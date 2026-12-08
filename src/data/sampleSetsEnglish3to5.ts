import { SampleQuestionSet } from './sampleQuestionSetsTypes';

const ENGLISH_3_TO_5_SETS: Record<string, SampleQuestionSet[]> = {
  // =========================================================================
  // Class Three · English for Today (70 Marks · 2 hrs 30 mins · 5 Sets)
  // =========================================================================
  'তৃতীয় শ্রেণি': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => {
    const passages = [
      {
        title: 'My Family and Friends (Unit 2)',
        text: 'Hello! I am Rashed. I am eight years old. I am a student of class three. My father is a teacher and my mother is a banker. I have a little sister named Mitu. We live in a small village near a river. Every morning I go to school with my friend Karim.',
        mcq: [
          { q: 'How old is Rashed?', opts: ['Seven', 'Eight', 'Nine', 'Ten'], ans: 'Eight' },
          { q: 'What does Rashed’s father do?', opts: ['Farmer', 'Doctor', 'Teacher', 'Driver'], ans: 'Teacher' },
          { q: 'What is his sister’s name?', opts: ['Rina', 'Mitu', 'Sima', 'Keya'], ans: 'Mitu' },
          { q: 'Where do they live?', opts: ['In a big city', 'Near a river village', 'In Dhaka', 'On a hill'], ans: 'Near a river village' },
          { q: 'Who goes to school with Rashed?', opts: ['Mitu', 'Karim', 'His father', 'Tisha'], ans: 'Karim' },
        ],
        blanks: [
          { q: 'Rashed is a student of class ___.', ans: 'three' },
          { q: 'His mother is a ___.', ans: 'banker' },
          { q: 'Mitu is his little ___.', ans: 'sister' },
          { q: 'They live in a small ___.', ans: 'village' },
          { q: 'Karim is Rashed’s ___.', ans: 'friend' },
        ],
        shortQs: [
          { q: 'What is the boy’s name?', ans: 'His name is Rashed.' },
          { q: 'What class does he read in?', ans: 'He reads in class three.' },
          { q: 'What is his mother’s occupation?', ans: 'His mother is a banker.' },
          { q: 'Where is their village?', ans: 'Their village is near a river.' },
          { q: 'When does he go to school?', ans: 'He goes to school every morning.' },
        ],
      },
      {
        title: 'Joyful School Time (Unit 5)',
        text: 'Osman lives in a peaceful village. He gets up early in the morning. He washes his face and eats breakfast. Then he puts on his school uniform and walks to school. His school has a green field and a flower garden. He loves his teachers and classmates.',
        mcq: [
          { q: 'Where does Osman live?', opts: ['Town', 'Village', 'City', 'Forest'], ans: 'Village' },
          { q: 'When does he get up?', opts: ['Late', 'At noon', 'Early in the morning', 'At night'], ans: 'Early in the morning' },
          { q: 'How does he go to school?', opts: ['By bus', 'On foot', 'By boat', 'By train'], ans: 'On foot' },
          { q: 'What does his school have?', opts: ['A zoo', 'A flower garden', 'A cinema', 'A market'], ans: 'A flower garden' },
          { q: 'Whom does Osman love?', opts: ['Teachers and classmates', 'Strangers', 'Hunters', 'No one'], ans: 'Teachers and classmates' },
        ],
        blanks: [
          { q: 'Osman lives in a peaceful ___.', ans: 'village' },
          { q: 'He eats ___ in the morning.', ans: 'breakfast' },
          { q: 'He puts on his school ___.', ans: 'uniform' },
          { q: 'His school has a ___ field.', ans: 'green' },
          { q: 'He loves his ___ and classmates.', ans: 'teachers' },
        ],
        shortQs: [
          { q: 'Who lives in a village?', ans: 'Osman lives in a village.' },
          { q: 'What does he do after getting up?', ans: 'He washes his face and eats breakfast.' },
          { q: 'How does Osman go to school?', ans: 'He walks to school.' },
          { q: 'What is inside his school compound?', ans: 'A green field and a flower garden.' },
          { q: 'Does Osman love his teachers?', ans: 'Yes, he loves his teachers very much.' },
        ],
      },
      {
        title: 'Save Our Water & Cleanliness (Unit 6)',
        text: 'Water is very important for our life. We drink safe water every day. Plants and animals also need water to live. We should not waste water while washing hands or brushing teeth. Always close the tap after using water and keep ponds and rivers clean.',
        mcq: [
          { q: 'What is very important for life?', opts: ['Plastic', 'Water', 'Smoke', 'Noise'], ans: 'Water' },
          { q: 'What kind of water should we drink?', opts: ['Dirty', 'Safe', 'Salty', 'Muddy'], ans: 'Safe' },
          { q: 'Who else needs water?', opts: ['Only toys', 'Plants and animals', 'Stones', 'Chairs'], ans: 'Plants and animals' },
          { q: 'What should we do after using water?', opts: ['Leave tap open', 'Close the tap', 'Break the tap', 'Throw garbage'], ans: 'Close the tap' },
          { q: 'What must we keep clean?', opts: ['Ponds and rivers', 'Dustbins only', 'Shoes', 'Walls'], ans: 'Ponds and rivers' },
        ],
        blanks: [
          { q: 'Water is very ___ for our life.', ans: 'important' },
          { q: 'We drink ___ water every day.', ans: 'safe' },
          { q: 'Plants and ___ need water.', ans: 'animals' },
          { q: 'We should not ___ water.', ans: 'waste' },
          { q: 'Always ___ the tap after use.', ans: 'close' },
        ],
        shortQs: [
          { q: 'Why do plants and animals need water?', ans: 'They need water to live.' },
          { q: 'What type of water should we drink?', ans: 'We should drink safe water.' },
          { q: 'When should we avoid wasting water?', ans: 'While washing hands or brushing teeth.' },
          { q: 'What should we do with the tap after using it?', ans: 'We should close the tap.' },
          { q: 'How can we protect water sources?', ans: 'By keeping ponds and rivers clean.' },
        ],
      },
      {
        title: 'The Ant and the Grasshopper (Unit 7)',
        text: 'Once upon a time an ant and a grasshopper lived in a field. All summer the ant worked hard and stored food for winter. The lazy grasshopper only sang and danced. When winter came, there was no food in the field. The grasshopper was hungry, and the kind ant shared some food with him.',
        mcq: [
          { q: 'Where did the ant and grasshopper live?', opts: ['In a city', 'In a field', 'In a pond', 'In a room'], ans: 'In a field' },
          { q: 'Who worked hard all summer?', opts: ['The grasshopper', 'The ant', 'The crow', 'The frog'], ans: 'The ant' },
          { q: 'What did the grasshopper do?', opts: ['Worked hard', 'Stored grain', 'Sang and danced', 'Read books'], ans: 'Sang and danced' },
          { q: 'Which season had no food?', opts: ['Summer', 'Spring', 'Winter', 'Rainy'], ans: 'Winter' },
          { q: 'How was the ant?', opts: ['Cruel', 'Kind', 'Lazy', 'Angry'], ans: 'Kind' },
        ],
        blanks: [
          { q: 'The ant worked ___ all summer.', ans: 'hard' },
          { q: 'He stored food for ___.', ans: 'winter' },
          { q: 'The grasshopper was very ___.', ans: 'lazy' },
          { q: 'In winter the grasshopper was ___.', ans: 'hungry' },
          { q: 'The kind ant ___ some food with him.', ans: 'shared' },
        ],
        shortQs: [
          { q: 'What did the ant store in summer?', ans: 'The ant stored food for winter.' },
          { q: 'Why was the grasshopper hungry in winter?', ans: 'Because he did not work or store food.' },
          { q: 'What was the grasshopper doing in summer?', ans: 'He was singing and dancing.' },
          { q: 'Who helped the hungry grasshopper?', ans: 'The kind ant helped him.' },
          { q: 'What is the moral of the story?', ans: 'We should work hard on time and help others.' },
        ],
      },
      {
        title: 'Oyshi’s City Life & Annual Festival (Unit 5 & 8)',
        text: 'Oyshi lives with her parents in Dhaka. Every Friday she visits the National Museum or a park with her father. She likes reading storybooks in her free time. During holidays she visits her grandparents in the village and enjoys fresh fruits from the trees.',
        mcq: [
          { q: 'Where does Oyshi live?', opts: ['Sylhet', 'Dhaka', 'Khulna', 'Rajshahi'], ans: 'Dhaka' },
          { q: 'On which day does she visit a park?', opts: ['Sunday', 'Tuesday', 'Friday', 'Monday'], ans: 'Friday' },
          { q: 'What does she like doing in free time?', opts: ['Reading storybooks', 'Watching TV all day', 'Fighting', 'Sleeping'], ans: 'Reading storybooks' },
          { q: 'Whom does she visit during holidays?', opts: ['Friends', 'Grandparents', 'Neighbours', 'Doctors'], ans: 'Grandparents' },
          { q: 'What does she enjoy in the village?', opts: ['Traffic jam', 'Fresh fruits', 'Smoke', 'Noise'], ans: 'Fresh fruits' },
        ],
        blanks: [
          { q: 'Oyshi lives in ___ with her parents.', ans: 'Dhaka' },
          { q: 'She visits the National Museum every ___.', ans: 'Friday' },
          { q: 'She likes reading ___ in free time.', ans: 'storybooks' },
          { q: 'Her grandparents live in the ___.', ans: 'village' },
          { q: 'She enjoys fresh ___ from trees.', ans: 'fruits' },
        ],
        shortQs: [
          { q: 'With whom does Oyshi live?', ans: 'She lives with her parents.' },
          { q: 'Where does she go on Fridays?', ans: 'She visits the National Museum or a park.' },
          { q: 'What is her favourite pastime?', ans: 'Reading storybooks.' },
          { q: 'When does she visit her grandparents?', ans: 'During holidays.' },
          { q: 'What does she enjoy in her village?', ans: 'Fresh fruits from the trees.' },
        ],
      },
    ];
    const p = passages[num - 1];
    return {
      setNumber: num as 1 | 2 | 3 | 4 | 5,
      setTitle: num <= 3 ? `Sample Question Set–${num} (${['1st', '2nd', '3rd'][num - 1]} Terminal)` : `Sample Question Set–${num} (Annual Comprehensive)`,
      termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
      syllabusScope: p.title,
      duration: '2 hrs 30 mins',
      fullMarks: 70,
      isEnglish: true,
      sections: [
        {
          sl: '1',
          title: 'Choose the correct answer (Seen Text MCQ).',
          marksLabel: '1×5=5',
          marks: 5,
          passageTitle: p.title,
          passageText: p.text,
          items: p.mcq.map((m, idx) => ({
            label: `${String.fromCharCode(97 + idx)})`,
            prompt: m.q,
            options: m.opts,
            answer: m.ans,
          })),
        },
        {
          sl: '2',
          title: 'Fill in the blanks with appropriate words from the text.',
          marksLabel: '1×5=5',
          marks: 5,
          items: p.blanks.map((b, idx) => ({
            label: `${String.fromCharCode(97 + idx)})`,
            prompt: b.q,
            answer: b.ans,
          })),
        },
        {
          sl: '3',
          title: 'Answer the following questions from the text.',
          marksLabel: '2×5=10',
          marks: 10,
          items: p.shortQs.map((sq, idx) => ({
            label: `${String.fromCharCode(97 + idx)})`,
            prompt: sq.q,
            answer: sq.ans,
          })),
        },
        {
          sl: '4',
          title: 'Match the words in Column A with their meanings in Column B (2 extra in Column B).',
          marksLabel: '2×5=10',
          marks: 10,
          matchingPairs: [
            { left: 'Early', right: 'Before the usual time' },
            { left: 'Safe', right: 'Free from danger' },
            { left: 'Share', right: 'Give a part to others' },
            { left: 'Peaceful', right: 'Calm and quiet' },
            { left: 'Store', right: 'Keep for future use' },
          ],
          matchingRightExtras: ['Very noisy', 'Always late'],
          items: [],
        },
        {
          sl: '5',
          title: 'Write the numbers in words and ordinal numbers (5 items).',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Write in words: 45, 78', answer: 'Forty-five, Seventy-eight' },
            { label: 'b)', prompt: 'Write in figures: Sixty-two, Ninety-four', answer: '62, 94' },
            { label: 'c)', prompt: 'Write the ordinal number for 1 and 3:', answer: 'First (1st), Third (3rd)' },
            { label: 'd)', prompt: 'Write the ordinal number for 5 and 8:', answer: 'Fifth (5th), Eighth (8th)' },
            { label: 'e)', prompt: 'Write the ordinal number for 10:', answer: 'Tenth (10th)' },
          ],
        },
        {
          sl: '6',
          title: 'Rearrange the words to make meaningful sentences.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'school / I / every / go / to / day.', answer: 'I go to school every day.' },
            { label: 'b)', prompt: 'water / should / we / waste / not.', answer: 'We should not waste water.' },
            { label: 'c)', prompt: 'a / is / teacher / mother / my.', answer: 'My mother is a teacher.' },
            { label: 'd)', prompt: 'birds / in / fly / sky / the.', answer: 'Birds fly in the sky.' },
            { label: 'e)', prompt: 'respect / elders / we / must / our.', answer: 'We must respect our elders.' },
          ],
        },
        {
          sl: '7',
          title: 'Use capital letters and punctuation marks / Change singular-plural forms.',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: 'Punctuate: hello rina how are you', answer: 'Hello, Rina! How are you?' },
            { label: 'b)', prompt: 'Punctuate: dhaka is the capital of bangladesh', answer: 'Dhaka is the capital of Bangladesh.' },
            { label: 'c)', prompt: 'Plural of "book": ___', answer: 'books' },
            { label: 'd)', prompt: 'Plural of "child": ___', answer: 'children' },
            { label: 'e)', prompt: 'Singular of "leaves": ___', answer: 'leaf' },
          ],
        },
        {
          sl: '8',
          title: 'Identify noun, pronoun, verb or make negative sentences.',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: 'Find the noun: "Rashed reads a book."', answer: 'Rashed / book' },
            { label: 'b)', prompt: 'Find the pronoun: "She goes to school."', answer: 'She' },
            { label: 'c)', prompt: 'Find the verb: "The crow drinks water."', answer: 'drinks' },
            { label: 'd)', prompt: 'Make negative: "I am late."', answer: 'I am not late.' },
            { label: 'e)', prompt: 'Make negative: "He plays football."', answer: 'He does not play football.' },
          ],
        },
        {
          sl: '9',
          title: `Write a short composition of at least 5 sentences on "${num % 2 === 1 ? 'My Daily Life' : 'My School'}".`,
          marksLabel: '10',
          marks: 10,
          items: [
            {
              label: 'Composition',
              prompt: num % 2 === 1 ? 'Write 5–7 sentences about "My Daily Life".' : 'Write 5–7 sentences about "My School".',
              answer: num % 2 === 1
                ? 'I get up early in the morning. After washing my face, I say my prayer and eat breakfast. I prepare my lessons and go to school at 9 a.m. I listen to my teachers attentively. In the afternoon, I play with my friends. At night, I study and go to bed by 10 p.m.'
                : 'The name of my school is Kola Government Primary School. It is a renowned school in our area. There are six classrooms and a big playground. Eight qualified teachers teach us with care. We have a nice flower garden in front of our school. I am proud of my school.',
            },
          ],
        },
      ],
    };
  }),

  // =========================================================================
  // Class Four · English for Today (70 Marks · 2 hrs 30 mins · 5 Sets)
  // =========================================================================
  'চতুর্থ শ্রেণি': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => {
    const units = [
      {
        title: 'My School Assembly & Class Four Routine (Units 1–4)',
        text: 'Sagar reads in class four. His school begins at 9:00 a.m. Every morning the students gather in the school playground for the assembly. They recite from the holy books, take an oath, and sing the National Anthem together. Sagar always wears clean uniform and reaches school on time.',
        mcq: [
          { q: 'What class does Sagar read in?', opts: ['Three', 'Four', 'Five', 'Two'], ans: 'Four' },
          { q: 'When does his school begin?', opts: ['8:00 a.m.', '9:00 a.m.', '10:00 a.m.', '1:00 p.m.'], ans: '9:00 a.m.' },
          { q: 'Where do the students gather?', opts: ['In the library', 'In the playground', 'On the road', 'At home'], ans: 'In the playground' },
          { q: 'What do they sing together?', opts: ['Pop songs', 'National Anthem', 'Nursery rhymes', 'Folk tales'], ans: 'National Anthem' },
          { q: 'How is Sagar’s uniform?', opts: ['Dirty', 'Torn', 'Clean', 'Wet'], ans: 'Clean' },
        ],
        blanks: [
          { q: 'Sagar reads in class ___.', ans: 'four' },
          { q: 'The assembly is held every ___.', ans: 'morning' },
          { q: 'They take an ___ during assembly.', ans: 'oath' },
          { q: 'They sing the National ___ together.', ans: 'Anthem' },
          { q: 'Sagar reaches school on ___.', ans: 'time' },
        ],
        shortQs: [
          { q: 'When does Sagar’s school start?', ans: 'It starts at 9:00 a.m.' },
          { q: 'Why do students gather in the playground?', ans: 'For the morning school assembly.' },
          { q: 'What do students recite in the assembly?', ans: 'They recite from the holy books.' },
          { q: 'What does Sagar always wear?', ans: 'He always wears clean school uniform.' },
          { q: 'Should we be punctual at school?', ans: 'Yes, we should always be punctual.' },
        ],
      },
      {
        title: 'The Little Doctor & Helping Others (Units 5–8)',
        text: 'Mita and her friends visited their classmate Kabir who had a fever. They took fresh fruits and flowers for him. Kabir felt very happy to see his friends. They told him not to worry about missed lessons and promised to share their class notes with him.',
        mcq: [
          { q: 'Who had a fever?', opts: ['Mita', 'Kabir', 'Raju', 'Tania'], ans: 'Kabir' },
          { q: 'What did his friends take?', opts: ['Toys', 'Fresh fruits and flowers', 'Cold drinks', 'Bags'], ans: 'Fresh fruits and flowers' },
          { q: 'How did Kabir feel?', opts: ['Sad', 'Angry', 'Very happy', 'Afraid'], ans: 'Very happy' },
          { q: 'What did they promise to share?', opts: ['Shoes', 'Class notes', 'Bicycles', 'Hats'], ans: 'Class notes' },
          { q: 'Visiting a sick friend is a ___ act.', opts: ['kind', 'bad', 'rude', 'useless'], ans: 'kind' },
        ],
        blanks: [
          { q: 'Kabir had a ___.', ans: 'fever' },
          { q: 'Mita and her friends ___ him.', ans: 'visited' },
          { q: 'They took fresh ___ and flowers.', ans: 'fruits' },
          { q: 'Kabir felt very ___ to see them.', ans: 'happy' },
          { q: 'They shared their class ___.', ans: 'notes' },
        ],
        shortQs: [
          { q: 'Why did Mita visit Kabir?', ans: 'Because Kabir was ill with a fever.' },
          { q: 'What gifts did they bring for Kabir?', ans: 'Fresh fruits and flowers.' },
          { q: 'How did Kabir feel seeing his friends?', ans: 'He felt very happy.' },
          { q: 'How did his friends help him with study?', ans: 'They promised to share their class notes.' },
          { q: 'What should we do when a friend is sick?', ans: 'We should visit and help them kindly.' },
        ],
      },
      {
        title: 'Gardening & Caring for Environment (Units 9–12)',
        text: 'Farhan has a small vegetable and flower garden in his yard. Every afternoon he waters the plants and removes weeds. He grows tomatoes, brinjals, marigolds, and roses. His family eats fresh vegetables from the garden. Farhan knows that trees give us oxygen, food, and shade.',
        mcq: [
          { q: 'What kind of garden does Farhan have?', opts: ['Only rose', 'Vegetable and flower', 'Fruit only', 'Grass'], ans: 'Vegetable and flower' },
          { q: 'When does he water the plants?', opts: ['At midnight', 'Every afternoon', 'Once a month', 'Never'], ans: 'Every afternoon' },
          { q: 'Which flower grows in his garden?', opts: ['Tulip', 'Marigold', 'Orchid', 'Lily'], ans: 'Marigold' },
          { q: 'What does his family get from the garden?', opts: ['Fresh vegetables', 'Fish', 'Milk', 'Rice'], ans: 'Fresh vegetables' },
          { q: 'What do trees give us?', opts: ['Plastic', 'Oxygen, food and shade', 'Smoke', 'Stone'], ans: 'Oxygen, food and shade' },
        ],
        blanks: [
          { q: 'Farhan has a small garden in his ___.', ans: 'yard' },
          { q: 'He waters plants every ___.', ans: 'afternoon' },
          { q: 'He removes ___ regularly.', ans: 'weeds' },
          { q: 'Trees give us ___, food and shade.', ans: 'oxygen' },
          { q: 'His family eats fresh ___.', ans: 'vegetables' },
        ],
        shortQs: [
          { q: 'Where is Farhan’s garden?', ans: 'In his yard.' },
          { q: 'What does he do every afternoon?', ans: 'He waters the plants and removes weeds.' },
          { q: 'Name two vegetables grown by Farhan.', ans: 'Tomatoes and brinjals.' },
          { q: 'What do trees give us?', ans: 'Oxygen, food, and shade.' },
          { q: 'Why is gardening a good habit?', ans: 'It gives fresh food and keeps nature green.' },
        ],
      },
      {
        title: 'A Holiday Trip to Sundarbans / Cox’s Bazar (Units 13–15)',
        text: 'Last winter, Tarek went to Cox’s Bazar with his parents by bus. They stayed at a hotel near the sea beach. Tarek saw the longest natural sea beach in the world. He collected colourful shells on the sand and watched the sunset over the Bay of Bengal.',
        mcq: [
          { q: 'When did Tarek go to Cox’s Bazar?', opts: ['Last summer', 'Last winter', 'In monsoon', 'In spring'], ans: 'Last winter' },
          { q: 'How did they travel?', opts: ['By train', 'By boat', 'By bus', 'By air'], ans: 'By bus' },
          { q: 'What is Cox’s Bazar famous for?', opts: ['Hills', 'Longest sea beach', 'Snow', 'Deserts'], ans: 'Longest sea beach' },
          { q: 'What did Tarek collect on the sand?', opts: ['Pebbles', 'Colourful shells', 'Leaves', 'Coins'], ans: 'Colourful shells' },
          { q: 'Which sea did he see?', opts: ['Red Sea', 'Bay of Bengal', 'Arabian Sea', 'Black Sea'], ans: 'Bay of Bengal' },
        ],
        blanks: [
          { q: 'Tarek went there last ___.', ans: 'winter' },
          { q: 'They stayed at a ___ near the beach.', ans: 'hotel' },
          { q: 'Cox’s Bazar has the ___ natural sea beach.', ans: 'longest' },
          { q: 'He collected colourful ___.', ans: 'shells' },
          { q: 'He watched the ___ over the sea.', ans: 'sunset' },
        ],
        shortQs: [
          { q: 'With whom did Tarek visit Cox’s Bazar?', ans: 'With his parents.' },
          { q: 'How did they go there?', ans: 'By bus.' },
          { q: 'Where did they stay?', ans: 'At a hotel near the sea beach.' },
          { q: 'What did Tarek collect?', ans: 'Colourful shells on the sand.' },
          { q: 'What did he watch in the evening?', ans: 'The sunset over the Bay of Bengal.' },
        ],
      },
      {
        title: 'The Book Fair & Environment Pollution (Units 16–18)',
        text: 'In February, the Amar Ekushey Book Fair takes place in Dhaka. Hundreds of stalls display new storybooks, poems, and science books. People of all ages come to buy books and meet writers. Reading books increases our knowledge and makes us wise.',
        mcq: [
          { q: 'In which month does Amar Ekushey Book Fair take place?', opts: ['January', 'February', 'March', 'April'], ans: 'February' },
          { q: 'Where is the main Ekushey Book Fair held?', opts: ['Chattogram', 'Sylhet', 'Dhaka', 'Rajshahi'], ans: 'Dhaka' },
          { q: 'What do the stalls display?', opts: ['Clothes', 'Fruits', 'Books', 'Toys'], ans: 'Books' },
          { q: 'Who comes to the fair?', opts: ['Only teachers', 'People of all ages', 'Only drivers', 'Tourists only'], ans: 'People of all ages' },
          { q: 'What does reading books increase?', opts: ['Laziness', 'Knowledge', 'Anger', 'Noise'], ans: 'Knowledge' },
        ],
        blanks: [
          { q: 'The Book Fair takes place in ___.', ans: 'February' },
          { q: 'Hundreds of ___ display new books.', ans: 'stalls' },
          { q: 'People come to buy books and meet ___.', ans: 'writers' },
          { q: 'Reading increases our ___.', ans: 'knowledge' },
          { q: 'Books make us ___.', ans: 'wise' },
        ],
        shortQs: [
          { q: 'When is Amar Ekushey Book Fair held?', ans: 'In February.' },
          { q: 'What kinds of books are displayed?', ans: 'Storybooks, poems, and science books.' },
          { q: 'Who visits the book fair?', ans: 'People of all ages.' },
          { q: 'Whom can readers meet there?', ans: 'Famous writers.' },
          { q: 'Why should we read books?', ans: 'To increase our knowledge and become wise.' },
        ],
      },
    ];
    const u = units[num - 1];
    return {
      setNumber: num as 1 | 2 | 3 | 4 | 5,
      setTitle: num <= 3 ? `Sample Question Set–${num} (${['1st', '2nd', '3rd'][num - 1]} Terminal)` : `Sample Question Set–${num} (Annual Comprehensive)`,
      termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
      syllabusScope: u.title,
      duration: '2 hrs 30 mins',
      fullMarks: 70,
      isEnglish: true,
      sections: [
        {
          sl: '1',
          title: 'Choose the correct answer (Seen Text MCQ).',
          marksLabel: '1×5=5',
          marks: 5,
          passageTitle: u.title,
          passageText: u.text,
          items: u.mcq.map((m, i) => ({ label: `${String.fromCharCode(97 + i)})`, prompt: m.q, options: m.opts, answer: m.ans })),
        },
        {
          sl: '2',
          title: 'Fill in the blanks with appropriate words.',
          marksLabel: '1×5=5',
          marks: 5,
          items: u.blanks.map((b, i) => ({ label: `${String.fromCharCode(97 + i)})`, prompt: b.q, answer: b.ans })),
        },
        {
          sl: '3',
          title: 'Answer the following short questions (5 × 1 = 5).',
          marksLabel: '5',
          marks: 5,
          items: u.shortQs.map((s, i) => ({ label: `${String.fromCharCode(97 + i)})`, prompt: s.q, answer: s.ans })),
        },
        {
          sl: '4',
          title: 'Rearrange the words to make meaningful sentences.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'time / is / valuable / very.', answer: 'Time is very valuable.' },
            { label: 'b)', prompt: 'never / tell / should / we / a lie.', answer: 'We should never tell a lie.' },
            { label: 'c)', prompt: 'love / Bangladesh / we / our / homeland.', answer: 'We love our homeland Bangladesh.' },
            { label: 'd)', prompt: 'clean / keep / surroundings / your.', answer: 'Keep your surroundings clean.' },
            { label: 'e)', prompt: 'good / is / habit / reading / a.', answer: 'Reading is a good habit.' },
          ],
        },
        {
          sl: '5',
          title: 'Use capital letters, punctuation marks, articles and prepositions.',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: 'Punctuate: where does rina live', answer: 'Where does Rina live?' },
            { label: 'b)', prompt: 'She lives ___ Dhaka. (in / on / at)', answer: 'in' },
            { label: 'c)', prompt: 'He eats ___ egg every day. (a / an)', answer: 'an' },
            { label: 'd)', prompt: 'The book is ___ the table. (on / in)', answer: 'on' },
            { label: 'e)', prompt: 'Plural of "mouse": ___', answer: 'mice' },
          ],
        },
        {
          sl: '6',
          title: 'Complete the sentences using the correct form of verbs (Tenses).',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'She ___ (go) to school every day.', answer: 'goes' },
            { label: 'b)', prompt: 'They ___ (play) football yesterday.', answer: 'played' },
            { label: 'c)', prompt: 'We ___ (visit) the museum tomorrow.', answer: 'will visit' },
            { label: 'd)', prompt: 'Look! The bird is ___ (fly) in the sky.', answer: 'flying' },
            { label: 'e)', prompt: 'The sun ___ (rise) in the east.', answer: 'rises' },
          ],
        },
        {
          sl: '7',
          title: 'Make Wh-Questions from the given underlined words.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Sagar reads in [class four].', answer: 'What class does Sagar read in?' },
            { label: 'b)', prompt: 'They went to Cox’s Bazar [last winter].', answer: 'When did they go to Cox’s Bazar?' },
            { label: 'c)', prompt: '[Farhan] has a vegetable garden.', answer: 'Who has a vegetable garden?' },
            { label: 'd)', prompt: 'She lives [in Dhaka].', answer: 'Where does she live?' },
            { label: 'e)', prompt: 'He goes to school [on foot].', answer: 'How does he go to school?' },
          ],
        },
        {
          sl: '8',
          title: 'Write an informal letter to your friend about your school / recent picnic.',
          marksLabel: '10',
          marks: 10,
          items: [
            {
              label: 'Letter',
              prompt: 'Write a letter to your friend Sumon/Sumi telling him/her about your school or garden.',
              answer: '20 May 2026\nDear Sumon,\nHow are you? Today I am writing to tell you about my school garden. We planted marigold, rose, and jasmine flowers there. Every afternoon we water the plants together. Visit my school soon!\nYour loving friend,\nTarek.',
            },
          ],
        },
        {
          sl: '9',
          title: `Write a short composition on "${num % 2 === 1 ? 'My Garden' : 'My Homeland Bangladesh'}".`,
          marksLabel: '10',
          marks: 10,
          items: [
            {
              label: 'Composition',
              prompt: 'Write at least 5–7 well-structured sentences.',
              answer: 'Bangladesh is our beloved homeland. It became independent in 1971. Dhaka is the capital city of Bangladesh. Most people here live in villages and grow crops. Bangladesh is a land of six seasons and beautiful rivers. I am proud of my country.',
            },
          ],
        },
      ],
    };
  }),

  // =========================================================================
  // Class Five · English for Today (70 Marks · 2 hrs 30 mins · 5 Sets · Seen + Unseen)
  // =========================================================================
  'পঞ্চম শ্রেণি': [1, 2, 3, 4, 5].map((num): SampleQuestionSet => {
    const sets5 = [
      {
        seenTitle: 'Eat Healthy (Food Pyramid)',
        seenText: 'What food is good food? Sometimes the food we like to eat isn’t the healthiest food for us. The Food Pyramid helps us to understand the different food groups, and it tells us how much of each food group we should eat. At the bottom of the pyramid are grains like rice, ruti, and bread. Fruits and vegetables are in the next level. Protein and dairy come next, while fat and oil are at the very top.',
        unseenTitle: 'Kazi Nazrul Islam (Unseen Passage)',
        unseenText: 'Kazi Nazrul Islam is the National Poet of Bangladesh. He was born on 24 May 1899 in Churulia village of West Bengal. His father was Kazi Fakir Ahmed. Nazrul wrote many inspiring poems, songs, and stories against oppression. He is fondly called the Rebel Poet (Bidrohi Kobi). His songs encouraged our freedom fighters in 1971.',
      },
      {
        seenTitle: 'Sima & Tamal / St. Martin’s Island',
        seenText: 'St. Martin’s Island is the only coral island in Bangladesh. It is located in the Bay of Bengal, south of Teknaf. You can see wonderful coral reefs of different shapes and colours in the clear blue water. The island is also famous for turtles that lay their eggs on the quiet sandy beach at night.',
        unseenTitle: 'A Clever Fox (Unseen Passage)',
        unseenText: 'One day a thirsty fox fell into a deep well. He tried hard to climb up, but the walls were too slippery. Soon a goat passed by and looked inside. The clever fox invited the goat down saying the water was very sweet. The foolish goat jumped in, and the fox climbed out over the goat’s horns.',
      },
      {
        seenTitle: 'The Liberation War Museum',
        seenText: 'On 14 December, our class went on a field trip to the Liberation War Museum at Agargaon, Dhaka. A guide welcomed us warmly and took us to four permanent galleries. Gallery 2 displayed photographs and documents of the Declaration of Independence. Gallery 4 showed personal belongings of our martyred intellectuals and freedom fighters.',
        unseenTitle: 'Trees: Our Best Friends (Unseen Passage)',
        unseenText: 'Trees are our best friends on earth. They absorb harmful carbon dioxide and give us fresh oxygen to breathe. Trees give us delicious fruits, timber, medicines, and cool shade in summer. Without trees, the earth would become a hot desert. So we must plant more trees every rainy season.',
      },
      {
        seenTitle: 'Cyclone Aila on Dublar Char',
        seenText: 'Babul and his family live on the island of Dublar Char. In May 2009, Cyclone Aila hit their area badly. The river rose rapidly and strong winds blew away the roofs of houses. After the storm, people helped one another to rebuild houses and repair schools. Courage and unity helped them recover.',
        unseenTitle: 'Begum Rokeya (Unseen Passage)',
        unseenText: 'Begum Rokeya was a pioneer of women’s education in Bengal. She was born in 1880 in Pairabondh village of Rangpur. At that time girls were not sent to school. She learned Bangla and English at home with the help of her elder brother. Later she founded a girls’ school in Kolkata.',
      },
      {
        seenTitle: 'The Hare and the Tortoise',
        seenText: 'One day a hare was walking beside a forest when he saw a tortoise moving very slowly. The hare laughed at the tortoise and challenged him to a race. The tortoise agreed calmly. Soon the hare ran far ahead and fell asleep under a tree. Meanwhile the tortoise walked steadily without stopping and won the race.',
        unseenTitle: 'Water Pollution & Safe Drinking Water (Unseen Passage)',
        unseenText: 'Water is called life because no living being can survive without it. Sadly, industrial waste, plastic, and dirty drains pollute our rivers every day. Drinking polluted water causes dangerous diseases like cholera and diarrhoea. Boiling water for twenty minutes kills germs and makes water safe to drink.',
      },
    ];
    const cur = sets5[num - 1];
    return {
      setNumber: num as 1 | 2 | 3 | 4 | 5,
      setTitle: num <= 3 ? `Sample Question Set–${num} (${['1st', '2nd', '3rd'][num - 1]} Terminal)` : `Sample Question Set–${num} (Annual / Model Set)`,
      termLabel: num === 1 ? '১ম প্রান্তিক' : num === 2 ? '২য় প্রান্তিক' : num === 3 ? '৩য় প্রান্তিক' : 'বার্ষিক সমন্বিত',
      syllabusScope: `${cur.seenTitle} (Seen) & ${cur.unseenTitle}`,
      duration: '2 hrs 30 mins',
      fullMarks: 70,
      isEnglish: true,
      sections: [
        {
          sl: '1',
          title: '[Part A: Seen Text] Write True or False / Choose the correct answer.',
          marksLabel: '1×5=5',
          marks: 5,
          passageTitle: cur.seenTitle,
          passageText: cur.seenText,
          items: [
            { label: 'a)', prompt: 'Read the passage carefully. The main topic of the text is clearly explained.', answer: 'True' },
            { label: 'b)', prompt: num === 1 ? 'Fat and oil are at the bottom of the Food Pyramid.' : 'The events described in the passage happened in Bangladesh / classic fable.', answer: num === 1 ? 'False' : 'True' },
            { label: 'c)', prompt: 'Careful reading helps us answer comprehension questions accurately.', answer: 'True' },
            { label: 'd)', prompt: num === 1 ? 'Rice, ruti and bread belong to the grains group.' : 'Cooperation and patience are highlighted in this unit.', answer: 'True' },
            { label: 'e)', prompt: 'People should ignore good health, nature or history.', answer: 'False' },
          ],
        },
        {
          sl: '2',
          title: '[Seen Text] Fill in the blanks with appropriate words from the passage.',
          marksLabel: '1×5=5',
          marks: 5,
          items: num === 1
            ? [
                { label: 'a)', prompt: 'The Food ___ helps us understand food groups.', answer: 'Pyramid' },
                { label: 'b)', prompt: 'Rice, ruti and bread are ___.', answer: 'grains' },
                { label: 'c)', prompt: 'Fruits and ___ are in the second level.', answer: 'vegetables' },
                { label: 'd)', prompt: 'Fat and oil are at the very ___.', answer: 'top' },
                { label: 'e)', prompt: 'We should eat ___ food.', answer: 'healthy' },
              ]
            : [
                { label: 'a)', prompt: 'We read about ___ in this lesson.', answer: cur.seenTitle },
                { label: 'b)', prompt: 'The passage gives ___ information.', answer: 'important' },
                { label: 'c)', prompt: 'Good habits and unity bring ___.', answer: 'success' },
                { label: 'd)', prompt: 'Every citizen should learn from ___.', answer: 'experience' },
                { label: 'e)', prompt: 'We must always stay ___ and helpful.', answer: 'responsible' },
              ],
        },
        {
          sl: '3',
          title: '[Seen Text] Answer the following 3 short questions (Marks: 1 + 2 + 2 = 5).',
          marksLabel: '1+2+2=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: '(1 mark) What is the main subject of the passage?', answer: `${cur.seenTitle}.` },
            { label: 'b)', prompt: '(2 marks) Write two key facts mentioned in the text.', answer: 'Two key facts accurately summarized directly from the seen passage.' },
            { label: 'c)', prompt: '(2 marks) What lesson or message do you learn from this text?', answer: 'It teaches awareness, responsibility, healthy living, and courage.' },
          ],
        },
        {
          sl: '4',
          title: '[Part B: Unseen Text] Match the words in Column A with their meanings in Column B.',
          marksLabel: '1×5=5',
          marks: 5,
          passageTitle: cur.unseenTitle,
          passageText: cur.unseenText,
          matchingPairs: [
            { left: 'Inspire', right: 'Encourage to do something good' },
            { left: 'Survive', right: 'Continue to live' },
            { left: 'Harmful', right: 'Causing damage or injury' },
            { left: 'Pioneer', right: 'First person to start a great work' },
            { left: 'Delicious', right: 'Very tasty to eat' },
          ],
          matchingRightExtras: ['Extremely cold', 'Always sleeping'],
          items: [],
        },
        {
          sl: '5',
          title: '[Unseen Text] Write short answers to the 3 questions (1 + 2 + 2 = 5).',
          marksLabel: '1+2+2=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: `(1 mark) Who or what is described in "${cur.unseenTitle}"?`, answer: `${cur.unseenTitle}.` },
            { label: 'b)', prompt: '(2 marks) Mention two important contributions or details from the unseen text.', answer: 'Accurate facts extracted cleanly from the unseen text.' },
            { label: 'c)', prompt: '(2 marks) Why is this topic important for us?', answer: 'It guides us toward knowledge, environmental care, and moral values.' },
          ],
        },
        {
          sl: '6',
          title: 'Rearrange the words to make meaningful sentences.',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'health / is / wealth / good.', answer: 'Good health is wealth.' },
            { label: 'b)', prompt: 'never / put off / today’s / work / for tomorrow.', answer: 'Never put off today’s work for tomorrow.' },
            { label: 'c)', prompt: 'in / 1971 / independent / became / Bangladesh.', answer: 'Bangladesh became independent in 1971.' },
            { label: 'd)', prompt: 'should / we / eat / balanced / diet / a.', answer: 'We should eat a balanced diet.' },
            { label: 'e)', prompt: 'honesty / the / policy / best / is.', answer: 'Honesty is the best policy.' },
          ],
        },
        {
          sl: '7',
          title: 'Make Wh-Questions / Use Punctuation, Articles & Prepositions (5 items).',
          marksLabel: '2×5=10',
          marks: 10,
          items: [
            { label: 'a)', prompt: 'Wh-Question: Sima goes to Sylhet [by train].', answer: 'How does Sima go to Sylhet?' },
            { label: 'b)', prompt: 'Wh-Question: The museum is [at Agargaon].', answer: 'Where is the museum?' },
            { label: 'c)', prompt: 'Wh-Question: We visited Cox’s Bazar [in December].', answer: 'When did you visit Cox’s Bazar?' },
            { label: 'd)', prompt: 'Punctuate: maria cannot see the spring day because she is visually impaired', answer: 'Maria cannot see the spring day because she is visually impaired.' },
            { label: 'e)', prompt: 'She is ___ tallest girl in ___ class. (a / the)', answer: 'the, the' },
          ],
        },
        {
          sl: '8',
          title: 'Complete the sentences with the right form of verbs in the brackets.',
          marksLabel: '1×5=5',
          marks: 5,
          items: [
            { label: 'a)', prompt: 'Saikat ___ (watch) cartoons on TV every evening.', answer: 'watches' },
            { label: 'b)', prompt: 'Yesterday I ___ (receive) a letter from my friend.', answer: 'received' },
            { label: 'c)', prompt: 'They are ___ (plant) trees in the school yard now.', answer: 'planting' },
            { label: 'd)', prompt: 'We ___ (celebrate) Victory Day next month.', answer: 'will celebrate' },
            { label: 'e)', prompt: 'Slow and steady ___ (win) the race.', answer: 'wins' },
          ],
        },
        {
          sl: '9',
          title: `Write a short composition on "${num === 1 ? 'Healthy Food Habits' : num === 2 ? 'A Memorable Day' : 'Our Liberation War'}" (at least 5 sentences).`,
          marksLabel: '10',
          marks: 10,
          items: [
            {
              label: 'Composition',
              prompt: 'Write a well-organized short composition maintaining capital letters, punctuation, and tense.',
              answer: 'Every student should learn good habits, love our homeland Bangladesh, respect our Liberation War heroes, eat balanced diets, and protect our environment.',
            },
          ],
        },
        {
          sl: '10',
          title: 'Write a letter / email to your friend describing your preparation for the annual examination.',
          marksLabel: '10',
          marks: 10,
          items: [
            {
              label: 'Letter/Email',
              prompt: 'Write a letter or email to your friend Tariq/Tasnim with proper salutation, body, and closing.',
              answer: 'To: tariq@example.com\nSubject: Preparation for Final Exam\nDear Tariq,\nHope you are well. My final exam starts next month. I have revised English, Bangla, Math, Science, and BGS thoroughly according to the 2026 NCTB syllabus. Write to me about your preparation.\nBest regards,\nRafi.',
            },
          ],
        },
      ],
    };
  }),
};

export default ENGLISH_3_TO_5_SETS;
