/* Shared Chinglish -> Idiomatic IELTS expression bank.
   UMD compatible: works in browser (window.CHINGLISH_BANK & VocabApp.chinglishBank) and Node (module.exports). */
(function (root, factory) {
  const api = factory()
  if (typeof module === 'object' && module.exports) {
    module.exports = api
  } else {
    root.CHINGLISH_BANK = api
    root.VocabApp = root.VocabApp || {}
    root.VocabApp.chinglishBank = api
  }
})(typeof self !== 'undefined' ? self : this, () => {
  'use strict'

  const ENTRIES = [
    {
      id: 'ch-001',
      chinglish: 'although ... but',
      pattern: '\\b(?:although|though|even\\s+though)\\b[^.!?\\n]{1,120},\\s*but\\b',
      idiomatic: ['although ..., ... (omit but)', '..., but ... (omit although)'],
      category: 'chinglish',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '英语中 although/though 与 but 不能同时连用，保留其中一个即可。',
      example: {
        wrong: 'Although it was expensive, but the service was reliable.',
        right: 'Although it was expensive, the service was reliable.'
      }
    },
    {
      id: 'ch-002',
      chinglish: 'because ... so',
      pattern: '\\bbecause\\b[^.!?\\n]{1,120},\\s*so\\b',
      idiomatic: ['because ..., ... (omit so)', '..., so ... (omit because)'],
      category: 'chinglish',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '英语中 because 和 so 不能同时出现在同一句中，二者只留其一。',
      example: {
        wrong: 'Because the rent increased, so many residents moved away.',
        right: 'Because the rent increased, many residents moved away.'
      }
    },
    {
      id: 'ch-003',
      chinglish: 'very like / very love / very enjoy',
      pattern: '\\bvery\\s+(?:like|likes|liked|love|loves|loved|enjoy|enjoys|enjoyed|hate|hates|hated)\\b',
      idiomatic: ['really like', 'like ... very much', 'thoroughly enjoy'],
      category: 'chinglish',
      scenes: ['speaking', 'translation', 'writing'],
      explanation: 'very 不能直接修饰动词 like/love/enjoy，应改用 really + 动词，或把 very much 放句末。',
      example: {
        wrong: 'I very like reading historical novels in my spare time.',
        right: 'I really enjoy reading historical novels in my spare time.'
      }
    },
    {
      id: 'ch-004',
      chinglish: 'there have / there has',
      pattern: '\\bthere\\s+(?:have|has)\\s+(?:a|an|the|many|some|several|numerous|few|no|lots\\s+of|a\\s+lot\\s+of|two|three|four|five|various)\\b',
      idiomatic: ['there is', 'there are'],
      category: 'chinglish',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '表示“某处有……”用 there be 句型，不能受中文“有”影响写成 there have/has。',
      example: {
        wrong: 'There have many parks in my hometown.',
        right: 'There are many parks in my hometown.'
      }
    },
    {
      id: 'ch-005',
      chinglish: 'in my opinion, I think',
      pattern: '\\bin\\s+my\\s+(?:opinion|view),?\\s+I\\s+(?:think|believe)\\b',
      idiomatic: ['In my opinion, ...', 'I believe that ...'],
      category: 'chinglish',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'In my opinion 和 I think 语义重复，保留其一更简洁地道。',
      example: {
        wrong: 'In my opinion, I think public transport should be subsidised.',
        right: 'In my opinion, public transport should be subsidised.'
      }
    },
    {
      id: 'ch-006',
      chinglish: 'according to my opinion',
      pattern: '\\baccording\\s+to\\s+my\\s+(?:opinion|view|point\\s+of\\s+view)\\b',
      idiomatic: ['in my opinion', 'from my perspective', 'in my view'],
      category: 'chinglish',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'according to 用于引用他人观点或权威来源，表达个人看法应用 in my opinion。',
      example: {
        wrong: 'According to my opinion, remote work boosts productivity.',
        right: 'In my opinion, remote work boosts productivity.'
      }
    },
    {
      id: 'ch-007',
      chinglish: 'under the help of',
      pattern: '\\bunder\\s+the\\s+help\\s+of\\b',
      idiomatic: ['with the help of', 'with the assistance of'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“在……的帮助下”英语固定搭配为 with the help of，不用 under。',
      example: {
        wrong: 'Under the help of my tutor, I improved my essay structure.',
        right: 'With the help of my tutor, I improved my essay structure.'
      }
    },
    {
      id: 'ch-008',
      chinglish: 'by this way',
      pattern: '\\bby\\s+this\\s+way\\b',
      idiomatic: ['in this way', 'by doing so', 'through this approach'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“通过这种方式”应说 in this way 或 by doing so，不与 by this way 搭配。',
      example: {
        wrong: 'By this way, cities can reduce air pollution effectively.',
        right: 'In this way, cities can reduce air pollution effectively.'
      }
    },
    {
      id: 'ch-009',
      chinglish: 'with the rapid development of society',
      pattern: '\\bwith\\s+the\\s+(?:rapid\\s+|fast\\s+)?development\\s+of\\s+(?:society|economy|the\\s+economy|technology|science)\\b',
      idiomatic: ['As technology advances rapidly', 'In today\'s increasingly digital world'],
      category: 'register',
      scenes: ['writing'],
      explanation: '该句式属于高度模板化的中式万能开头，建议直接切入具体背景或原因。',
      example: {
        wrong: 'With the rapid development of society, people face greater stress.',
        right: 'As urban lifestyles become faster-paced, residents face greater stress.'
      }
    },
    {
      id: 'ch-010',
      chinglish: 'every coin has two sides',
      pattern: '\\bevery\\s+coin\\s+has\\s+two\\s+sides\\b',
      idiomatic: ['offers both advantages and drawbacks', 'brings clear benefits alongside certain risks'],
      category: 'register',
      scenes: ['writing', 'speaking'],
      explanation: '这是高频背诵套话，雅思写作与口语中建议直接点出具体利弊。',
      example: {
        wrong: 'Every coin has two sides when it comes to automation.',
        right: 'Automation brings higher efficiency alongside the risk of job displacement.'
      }
    },
    {
      id: 'ch-011',
      chinglish: 'my body is healthy',
      pattern: '\\b(?:my|his|her|our|their)\\s+body\\s+is\\s+(?:very\\s+)?healthy\\b',
      idiomatic: ['I am in good health', 'stay physically fit', 'maintain good health'],
      category: 'chinglish',
      scenes: ['speaking', 'translation'],
      explanation: '英文不说“我的身体很健康”，而用人作主语：be in good health / be healthy。',
      example: {
        wrong: 'Regular jogging ensures my body is healthy.',
        right: 'Regular jogging keeps me in good health.'
      }
    },
    {
      id: 'ch-012',
      chinglish: 'price is expensive / price is cheap',
      pattern: '\\b(?:the\\s+)?prices?\\s+(?:is|are|was|were)\\s+(?:very\\s+|too\\s+|quite\\s+)?(?:expensive|cheap)\\b',
      idiomatic: ['the price is high', 'the price is low', 'reasonably priced'],
      category: 'collocation',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: 'price 只能说高或低（high/low），不能说 expensive/cheap；物品本身才用 expensive/cheap。',
      example: {
        wrong: 'The price is very expensive in the city centre.',
        right: 'The price is very high in the city centre.'
      }
    },
    {
      id: 'ch-013',
      chinglish: 'cheap price / expensive price',
      pattern: '\\b(?:cheap|expensive)\\s+prices?\\b',
      idiomatic: ['low price', 'high price', 'affordable price'],
      category: 'collocation',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '修饰 price 应用 high/low/affordable，避免用 cheap/expensive 直接修饰 price。',
      example: {
        wrong: 'Online stores attract shoppers with cheap prices.',
        right: 'Online stores attract shoppers with low prices.'
      }
    },
    {
      id: 'ch-014',
      chinglish: 'population is many / much population',
      pattern: '\\b(?:many|much)\\s+population\\b|\\bpopulation\\s+(?:is|are)\\s+(?:very\\s+)?(?:many|much)\\b',
      idiomatic: ['a large population', 'the population is large'],
      category: 'collocation',
      scenes: ['writing', 'translation', 'speaking'],
      explanation: '英语中形容人口多用 large population，不用 many/much 修饰 population。',
      example: {
        wrong: 'Coastal cities have many population due to job opportunities.',
        right: 'Coastal cities have a large population due to job opportunities.'
      }
    },
    {
      id: 'ch-015',
      chinglish: 'traffic is crowded',
      pattern: '\\btraffic\\s+(?:is|was|becomes?)\\s+(?:very\\s+|too\\s+|extremely\\s+)?crowded\\b',
      idiomatic: ['traffic is heavy', 'traffic is congested'],
      category: 'collocation',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '形容交通拥堵地道表达为 heavy traffic 或 congested，不用 crowded 修饰 traffic。',
      example: {
        wrong: 'During rush hour, the traffic is very crowded.',
        right: 'During rush hour, the traffic is very heavy.'
      }
    },
    {
      id: 'ch-016',
      chinglish: 'learn knowledge / study knowledge',
      pattern: '\\b(?:learn|learns|learned|learning|study|studies|studied|studying)\\s+(?:new\\s+|more\\s+|much\\s+)?knowledge\\b',
      idiomatic: ['acquire knowledge', 'gain knowledge', 'broaden one\'s knowledge'],
      category: 'collocation',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '英文习惯说 acquire/gain knowledge，“学知识”直译为 learn knowledge 属于中式搭配。',
      example: {
        wrong: 'Students can learn knowledge from practical projects.',
        right: 'Students can acquire knowledge from practical projects.'
      }
    },
    {
      id: 'ch-017',
      chinglish: 'open the light / close the light',
      pattern: '\\b(?:open|opens|opened|opening|close|closes|closed|closing)\\s+(?:the\\s+)?lights?\\b',
      idiomatic: ['turn on the light', 'switch off the light'],
      category: 'chinglish',
      scenes: ['speaking', 'translation'],
      explanation: '开关灯或电器应使用 turn on/off 或 switch on/off，不能直译为 open/close。',
      example: {
        wrong: 'Please open the light before you start reading.',
        right: 'Please turn on the light before you start reading.'
      }
    },
    {
      id: 'ch-018',
      chinglish: 'open the TV / close the computer',
      pattern: '\\b(?:open|opens|opened|opening|close|closes|closed|closing)\\s+(?:the\\s+)?(?:TV|television|computer|air\\s+conditioner|heater|fan)\\b',
      idiomatic: ['turn on the TV', 'switch off the computer'],
      category: 'chinglish',
      scenes: ['speaking', 'translation'],
      explanation: '开关电视、电脑或空调应使用 turn on/off 或 switch on/off，而非 open/close。',
      example: {
        wrong: 'He forgot to close the computer before leaving the office.',
        right: 'He forgot to turn off the computer before leaving the office.'
      }
    },
    {
      id: 'ch-019',
      chinglish: 'play phone / play mobile phone',
      pattern: '\\bplay(?:s|ed|ing)?\\s+(?:with\\s+)?(?:their\\s+|my\\s+|his\\s+|her\\s+|the\\s+)?(?:mobile\\s+|smart\\s*)?phones?\\b',
      idiomatic: ['use one\'s phone', 'scroll on one\'s phone', 'spend time on one\'s phone'],
      category: 'chinglish',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“玩手机”不能直译为 play phone，地道表达为 use one\'s phone 或 scroll through one\'s phone。',
      example: {
        wrong: 'Many commuters play their phones on the subway.',
        right: 'Many commuters scroll on their phones on the subway.'
      }
    },
    {
      id: 'ch-020',
      chinglish: 'eat medicine',
      pattern: '\\b(?:eat|eats|ate|eaten|eating)\\s+(?:some\\s+|the\\s+)?medicine\\b',
      idiomatic: ['take medicine', 'take medication'],
      category: 'collocation',
      scenes: ['speaking', 'translation'],
      explanation: '“吃药”在英语中固定搭配为 take medicine，不用 eat。',
      example: {
        wrong: 'You should eat medicine after dinner.',
        right: 'You should take medicine after dinner.'
      }
    },
    {
      id: 'ch-021',
      chinglish: 'see a book / watch a book',
      pattern: '\\b(?:see|sees|saw|seeing|watch|watches|watched|watching)\\s+(?:a|the|this|that|some)\\s+books?\\b',
      idiomatic: ['read a book', 'browse a book'],
      category: 'collocation',
      scenes: ['speaking', 'translation'],
      explanation: '“看书”应使用 read a book，不能直译为 see/watch a book。',
      example: {
        wrong: 'She likes to watch a book before going to sleep.',
        right: 'She likes to read a book before going to sleep.'
      }
    },
    {
      id: 'ch-022',
      chinglish: 'see the TV / look a movie',
      pattern: '\\b(?:see\\s+the\\s+TV|look\\s+(?:at\\s+)?a\\s+movie)\\b',
      idiomatic: ['watch TV', 'watch a movie'],
      category: 'collocation',
      scenes: ['speaking', 'translation'],
      explanation: '看电视或看电影应用 watch TV / watch a movie，不与 look/see the TV 搭配。',
      example: {
        wrong: 'We stayed home to see the TV last night.',
        right: 'We stayed home to watch TV last night.'
      }
    },
    {
      id: 'ch-023',
      chinglish: 'big rain / strong rain',
      pattern: '\\b(?:big|strong|large)\\s+rain\\b',
      idiomatic: ['heavy rain', 'torrential rain'],
      category: 'collocation',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“大雨”在英文中固定用 heavy rain，不用 big/strong rain。',
      example: {
        wrong: 'The outdoor concert was cancelled because of big rain.',
        right: 'The outdoor concert was cancelled because of heavy rain.'
      }
    },
    {
      id: 'ch-024',
      chinglish: 'big wind / heavy wind',
      pattern: '\\b(?:big|heavy)\\s+wind\\b',
      idiomatic: ['strong wind', 'high winds'],
      category: 'collocation',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“大风”地道搭配是 strong wind 或 high winds，不用 big/heavy wind。',
      example: {
        wrong: 'Heavy wind damaged several trees along the coast.',
        right: 'Strong wind damaged several trees along the coast.'
      }
    },
    {
      id: 'ch-025',
      chinglish: 'do mistakes / do a mistake',
      pattern: '\\b(?:do|does|did|doing|done)\\s+(?:a\\s+|many\\s+|some\\s+|several\\s+)?mistakes?\\b',
      idiomatic: ['make a mistake', 'make mistakes'],
      category: 'collocation',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“犯错”固定搭配是 make a mistake / make mistakes，不能用 do。',
      example: {
        wrong: 'Everyone does mistakes when learning a new language.',
        right: 'Everyone makes mistakes when learning a new language.'
      }
    },
    {
      id: 'ch-026',
      chinglish: 'do a decision',
      pattern: '\\b(?:do|does|did|doing|done)\\s+(?:a\\s+|the\\s+|this\\s+|an\\s+important\\s+)?decisions?\\b',
      idiomatic: ['make a decision', 'reach a decision'],
      category: 'collocation',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“做决定”固定搭配是 make a decision，不用 do。',
      example: {
        wrong: 'Graduates must do a decision about their future career.',
        right: 'Graduates must make a decision about their future career.'
      }
    },
    {
      id: 'ch-027',
      chinglish: 'do progress',
      pattern: '\\b(?:do|does|did|doing|done)\\s+(?:great\\s+|rapid\\s+|significant\\s+|some\\s+)?progress\\b',
      idiomatic: ['make progress', 'achieve steady progress'],
      category: 'collocation',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“取得进步”应搭配 make progress，不能用 do progress。',
      example: {
        wrong: 'She has done rapid progress in listening comprehension.',
        right: 'She has made rapid progress in listening comprehension.'
      }
    },
    {
      id: 'ch-028',
      chinglish: 'make homework',
      pattern: '\\b(?:make|makes|made|making)\\s+(?:my|his|her|our|their|the)?\\s*homework\\b',
      idiomatic: ['do homework', 'complete assignments'],
      category: 'collocation',
      scenes: ['speaking', 'translation'],
      explanation: '“做作业”固定搭配为 do homework，不用 make homework。',
      example: {
        wrong: 'Children spend two hours making homework every evening.',
        right: 'Children spend two hours doing homework every evening.'
      }
    },
    {
      id: 'ch-029',
      chinglish: 'make research',
      pattern: '\\b(?:make|makes|made|making)\\s+(?:a\\s+|some\\s+|further\\s+)?research\\b',
      idiomatic: ['conduct research', 'carry out research', 'do research'],
      category: 'collocation',
      scenes: ['writing', 'translation'],
      explanation: '学术语境下“做研究”应使用 conduct/carry out/do research，而非 make research。',
      example: {
        wrong: 'Universities should make research on renewable energy.',
        right: 'Universities should conduct research on renewable energy.'
      }
    },
    {
      id: 'ch-030',
      chinglish: 'make sports / play exercise',
      pattern: '\\b(?:make\\s+sports|play\\s+exercise)\\b',
      idiomatic: ['play sports', 'do exercise', 'work out'],
      category: 'collocation',
      scenes: ['speaking', 'translation'],
      explanation: '运动搭配为 play sports 或 do exercise，避免混用成 make sports / play exercise。',
      example: {
        wrong: 'Teenagers should make sports regularly to stay energetic.',
        right: 'Teenagers should play sports regularly to stay energetic.'
      }
    },
    {
      id: 'ch-031',
      chinglish: 'go to abroad',
      pattern: '\\b(?:go|goes|went|going|gone|study|studied|studying|travel|travelled|traveled|live|lived)\\s+to\\s+abroad\\b',
      idiomatic: ['go abroad', 'study abroad'],
      category: 'preposition',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: 'abroad 是副词，前面不加介词 to，直接说 go abroad / study abroad。',
      example: {
        wrong: 'Many students choose to go to abroad for postgraduate degrees.',
        right: 'Many students choose to go abroad for postgraduate degrees.'
      }
    },
    {
      id: 'ch-032',
      chinglish: 'return back / repeat again',
      pattern: '\\b(?:return(?:s|ed|ing)?\\s+back|repeat(?:s|ed|ing)?\\s+again)\\b',
      idiomatic: ['return', 'go back', 'repeat'],
      category: 'chinglish',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'return 本身含“回”、repeat 本身含“再”，加 back 或 again 属于中式语义重复。',
      example: {
        wrong: 'They decided to return back to their hometown after graduation.',
        right: 'They decided to return to their hometown after graduation.'
      }
    },
    {
      id: 'ch-033',
      chinglish: 'marry with',
      pattern: '\\bmarr(?:y|ies|ied|ying)\\s+with\\b',
      idiomatic: ['marry sb', 'be married to sb'],
      category: 'preposition',
      scenes: ['speaking', 'translation'],
      explanation: 'marry 为及物动词直接接宾语，状态搭配为 be married to，不用 marry with。',
      example: {
        wrong: 'She plans to marry with her college classmate next year.',
        right: 'She plans to marry her college classmate next year.'
      }
    },
    {
      id: 'ch-034',
      chinglish: 'discuss about',
      pattern: '\\bdiscuss(?:es|ed|ing)?\\s+about\\b',
      idiomatic: ['discuss sth', 'have a discussion about sth'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'discuss 是及物动词，直接接讨论对象，不要加多余介词 about。',
      example: {
        wrong: 'The committee met to discuss about the housing budget.',
        right: 'The committee met to discuss the housing budget.'
      }
    },
    {
      id: 'ch-035',
      chinglish: 'emphasize on',
      pattern: '\\bemphasi[sz](?:e|es|ed|ing)\\s+on\\b',
      idiomatic: ['emphasise sth', 'place emphasis on sth'],
      category: 'preposition',
      scenes: ['writing', 'translation'],
      explanation: '动词 emphasise/emphasize 直接接宾语，名词短语才用 place emphasis on。',
      example: {
        wrong: 'Schools should emphasize on critical thinking skills.',
        right: 'Schools should emphasize critical thinking skills.'
      }
    },
    {
      id: 'ch-036',
      chinglish: 'contact with sb',
      pattern: '\\bcontact(?:s|ed|ing)?\\s+with\\s+(?:me|him|her|us|them|customers|clients|friends|people|the\\s+office)\\b',
      idiomatic: ['contact sb', 'keep in touch with sb'],
      category: 'preposition',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '作动词时 contact 直接接人，不加 with；名词短语才用 be in contact with。',
      example: {
        wrong: 'Please contact with me if you need further details.',
        right: 'Please contact me if you need further details.'
      }
    },
    {
      id: 'ch-037',
      chinglish: 'serve for the people/society',
      pattern: '\\bserv(?:e|es|ed|ing)\\s+for\\s+(?:the\\s+)?(?:people|public|society|community|country|customers)\\b',
      idiomatic: ['serve the community', 'serve society'],
      category: 'preposition',
      scenes: ['writing', 'translation'],
      explanation: 'serve 表示“为……服务”时直接接宾语，不需要加介词 for。',
      example: {
        wrong: 'Public libraries exist to serve for the community.',
        right: 'Public libraries exist to serve the community.'
      }
    },
    {
      id: 'ch-038',
      chinglish: 'accompany with',
      pattern: '\\baccompan(?:y|ies|ied|ying)\\s+with\\b',
      idiomatic: ['accompany sb', 'be accompanied by'],
      category: 'preposition',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: 'accompany 是及物动词，直接接陪伴对象，不加 with。',
      example: {
        wrong: 'I often accompany with my parents on weekend trips.',
        right: 'I often accompany my parents on weekend trips.'
      }
    },
    {
      id: 'ch-039',
      chinglish: 'enter into a room/school',
      pattern: '\\benter(?:s|ed|ing)?\\s+into\\s+(?:the\\s+|a\\s+)?(?:room|house|building|office|classroom|university|school|park|hall)\\b',
      idiomatic: ['enter the room', 'enter university'],
      category: 'preposition',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '进入具体场所直接用 enter + 地点，不加 into（enter into 多用于协议、讨论）。',
      example: {
        wrong: 'Candidates must switch off phones before they enter into the hall.',
        right: 'Candidates must switch off phones before they enter the hall.'
      }
    },
    {
      id: 'ch-040',
      chinglish: 'lack of (as verb)',
      pattern: '\\b(?:I|we|you|they|people|students|graduates|workers|children|cities|governments|companies)\\s+lack\\s+of\\b',
      idiomatic: ['lack sth', 'suffer from a lack of sth'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'lack 作动词时直接接宾语，不加 of；只有作名词时才说 a lack of。',
      example: {
        wrong: 'Many young graduates lack of practical experience.',
        right: 'Many young graduates lack practical experience.'
      }
    },
    {
      id: 'ch-041',
      chinglish: 'affect on',
      pattern: '\\baffect(?:s|ed|ing)?\\s+on\\b',
      idiomatic: ['affect sth', 'have an effect on sth'],
      category: 'preposition',
      scenes: ['writing', 'translation'],
      explanation: 'affect 是及物动词，直接接宾语；加 on 是和名词短语 effect on 混淆。',
      example: {
        wrong: 'Noise pollution can seriously affect on sleep quality.',
        right: 'Noise pollution can seriously affect sleep quality.'
      }
    },
    {
      id: 'ch-042',
      chinglish: 'pay attention on',
      pattern: '\\bpay(?:s|ing)?\\s+(?:more\\s+|close\\s+|greater\\s+)?attention\\s+on\\b',
      idiomatic: ['pay attention to', 'focus on'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '固定搭配为 pay attention to，介词不能用 on。',
      example: {
        wrong: 'Parents should pay more attention on children\'s mental health.',
        right: 'Parents should pay more attention to children\'s mental health.'
      }
    },
    {
      id: 'ch-043',
      chinglish: 'depend in / rely in',
      pattern: '\\b(?:depend|depends|depended|depending|rely|relies|relied|relying)\\s+in\\b',
      idiomatic: ['depend on', 'rely on'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'depend 和 rely 的固定介词搭配都是 on/upon，不能用 in。',
      example: {
        wrong: 'Urban commuters depend in reliable train schedules.',
        right: 'Urban commuters depend on reliable train schedules.'
      }
    },
    {
      id: 'ch-044',
      chinglish: 'solution of',
      pattern: '\\bsolutions?\\s+of\\s+(?:the\\s+|this\\s+|urban\\s+|traffic\\s+|housing\\s+|environmental\\s+)?(?:problem|issue|congestion|crisis|pollution|shortage)\\b',
      idiomatic: ['solution to', 'way to address'],
      category: 'preposition',
      scenes: ['writing', 'translation'],
      explanation: '“……的解决办法”固定搭配是 solution to，不用 solution of。',
      example: {
        wrong: 'Expanding transit is a practical solution of urban congestion.',
        right: 'Expanding transit is a practical solution to urban congestion.'
      }
    },
    {
      id: 'ch-045',
      chinglish: 'impact to / effect to',
      pattern: '\\b(?:impact|effect)\\s+to\\s+(?:the\\s+|our\\s+|local\\s+|public\\s+|human\\s+|children\'s\\s+)?(?:environment|economy|health|society|life|lives|education)\\b',
      idiomatic: ['impact on', 'effect on'],
      category: 'preposition',
      scenes: ['writing', 'translation'],
      explanation: 'impact 和 effect 表示“对……的影响”时，固定搭配介词 on，不用 to。',
      example: {
        wrong: 'Plastic waste has a lasting impact to the environment.',
        right: 'Plastic waste has a lasting impact on the environment.'
      }
    },
    {
      id: 'ch-046',
      chinglish: 'harmful for',
      pattern: '\\bharmful\\s+for\\b',
      idiomatic: ['harmful to', 'detrimental to'],
      category: 'preposition',
      scenes: ['writing', 'translation', 'speaking'],
      explanation: '“对……有害”的固定搭配是 harmful to，而非 harmful for。',
      example: {
        wrong: 'Excessive screen time is harmful for eyesight.',
        right: 'Excessive screen time is harmful to eyesight.'
      }
    },
    {
      id: 'ch-047',
      chinglish: 'interested on',
      pattern: '\\binterested\\s+on\\b',
      idiomatic: ['interested in', 'keen on'],
      category: 'preposition',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“对……感兴趣”应使用 interested in（若用 on 则需改动词短语 keen on）。',
      example: {
        wrong: 'I am very interested on traditional architecture.',
        right: 'I am very interested in traditional architecture.'
      }
    },
    {
      id: 'ch-048',
      chinglish: 'familiar on',
      pattern: '\\bfamiliar\\s+on\\b',
      idiomatic: ['familiar with', 'well acquainted with'],
      category: 'preposition',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“熟悉某事物”固定搭配为 be familiar with，不用 on。',
      example: {
        wrong: 'Older workers may not be familiar on new digital tools.',
        right: 'Older workers may not be familiar with new digital tools.'
      }
    },
    {
      id: 'ch-049',
      chinglish: 'in the same time',
      pattern: '\\bin\\s+the\\s+same\\s+time\\b',
      idiomatic: ['at the same time', 'simultaneously'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“同时”的固定介词短语是 at the same time，不用 in。',
      example: {
        wrong: 'In the same time, governments must protect local wildlife.',
        right: 'At the same time, governments must protect local wildlife.'
      }
    },
    {
      id: 'ch-050',
      chinglish: 'in the other hand',
      pattern: '\\bin\\s+the\\s+other\\s+hand\\b',
      idiomatic: ['on the other hand', 'conversely'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“另一方面”的固定搭配为 on the other hand，不能写成 in the other hand。',
      example: {
        wrong: 'In the other hand, online courses lack face-to-face interaction.',
        right: 'On the other hand, online courses lack face-to-face interaction.'
      }
    },
    {
      id: 'ch-051',
      chinglish: 'on my opinion',
      pattern: '\\bon\\s+my\\s+(?:opinion|view)\\b',
      idiomatic: ['in my opinion', 'in my view'],
      category: 'preposition',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“在我看来”固定搭配介词 in（in my opinion），不用 on。',
      example: {
        wrong: 'On my opinion, museum admission should remain free.',
        right: 'In my opinion, museum admission should remain free.'
      }
    },
    {
      id: 'ch-052',
      chinglish: 'in the weekend',
      pattern: '\\bin\\s+the\\s+weekends?\\b',
      idiomatic: ['at the weekend', 'on weekends', 'on the weekend'],
      category: 'preposition',
      scenes: ['speaking', 'translation'],
      explanation: '“在周末”英式用 at the weekend、美式用 on the weekend，不用 in the weekend。',
      example: {
        wrong: 'I usually visit my grandparents in the weekend.',
        right: 'I usually visit my grandparents at the weekend.'
      }
    },
    {
      id: 'ch-053',
      chinglish: 'before X years (instead of X years ago)',
      pattern: '\\bbefore\\s+(?:two|three|four|five|six|seven|eight|nine|ten|several|a\\s+few|\\d+)\\s+(?:years|months|weeks|days)\\b',
      idiomatic: ['... years ago', '... months ago'],
      category: 'chinglish',
      scenes: ['speaking', 'translation'],
      explanation: '“几年前”应说 X years ago，直接按中文语序说 before X years 属于中式英语。',
      example: {
        wrong: 'I moved to this city before five years.',
        right: 'I moved to this city five years ago.'
      }
    },
    {
      id: 'ch-054',
      chinglish: 'how to say (spoken filler)',
      pattern: '\\bhow\\s+to\\s+say\\s*[,?.]',
      idiomatic: ['how should I put it,', 'it is hard to put into words,'],
      category: 'chinglish',
      scenes: ['speaking'],
      explanation: '口语卡壳时说 how to say 属于直译“怎么说呢”，可替换为 how should I put it。',
      example: {
        wrong: 'How to say, the atmosphere there felt really welcoming.',
        right: 'How should I put it, the atmosphere there felt really welcoming.'
      }
    },
    {
      id: 'ch-055',
      chinglish: 'as we all know (overused opener)',
      pattern: '\\bas\\s+we\\s+all\\s+know\\b',
      idiomatic: ['it is widely recognised that', 'it is generally acknowledged that'],
      category: 'register',
      scenes: ['writing'],
      explanation: 'as we all know 在雅思写作中过于口语化和套路化，宜改用更客观的学术句式。',
      example: {
        wrong: 'As we all know, clean water is vital for human survival.',
        right: 'It is widely recognised that clean water is vital for human survival.'
      }
    },
    {
      id: 'ch-056',
      chinglish: 'bring convenience to',
      pattern: '\\bbring(?:s|ing)?\\s+(?:great\\s+|much\\s+|a\\s+lot\\s+of\\s+)?convenience\\s+to\\b',
      idiomatic: ['make life more convenient for', 'offer greater convenience to'],
      category: 'chinglish',
      scenes: ['writing', 'translation', 'speaking'],
      explanation: '“带来便利”直译为 bring convenience to 较生硬，地道表达为 make ... more convenient。',
      example: {
        wrong: 'Mobile payment brings great convenience to daily shopping.',
        right: 'Mobile payment makes daily shopping far more convenient.'
      }
    },
    {
      id: 'ch-057',
      chinglish: 'broaden our horizon (singular)',
      pattern: '\\bbroaden(?:s|ed|ing)?\\s+(?:our|my|their|students\'?)\\s+horizon\\b',
      idiomatic: ['broaden our horizons', 'widen one\'s perspective'],
      category: 'collocation',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“开阔眼界”固定短语中 horizons 通常用复数：broaden one\'s horizons。',
      example: {
        wrong: 'International travel can broaden our horizon.',
        right: 'International travel can broaden our horizons.'
      }
    },
    {
      id: 'ch-058',
      chinglish: 'living level',
      pattern: '\\bliving\\s+levels?\\b',
      idiomatic: ['standard of living', 'living standards'],
      category: 'chinglish',
      scenes: ['writing', 'translation'],
      explanation: '“生活水平”地道英语是 living standards 或 standard of living，而非 living level。',
      example: {
        wrong: 'Economic growth has improved people\'s living level.',
        right: 'Economic growth has improved people\'s living standards.'
      }
    },
    {
      id: 'ch-059',
      chinglish: 'make our life colorful',
      pattern: '\\bmake(?:s|ing)?\\s+(?:our|my|their|people\'s)\\s+li(?:fe|ves)\\s+(?:more\\s+)?colou?rful\\b',
      idiomatic: ['enrich our lives', 'make life more fulfilling'],
      category: 'chinglish',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '“让生活丰富多彩”直译为 make life colorful 略显中式，改用 enrich our lives 更地道。',
      example: {
        wrong: 'Hobbies and music can make our life colorful.',
        right: 'Hobbies and music can enrich our lives.'
      }
    },
    {
      id: 'ch-060',
      chinglish: 'release pressure / release stress',
      pattern: '\\breleas(?:e|es|ed|ing)\\s+(?:their\\s+|our\\s+|my\\s+)?(?:pressure|stress)\\b',
      idiomatic: ['relieve stress', 'alleviate pressure', 'unwind'],
      category: 'collocation',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: '“释放/缓解压力”地道搭配是 relieve stress 或 alleviate pressure，不用 release。',
      example: {
        wrong: 'Listening to music helps workers release stress after work.',
        right: 'Listening to music helps workers relieve stress after work.'
      }
    },
    {
      id: 'ch-061',
      chinglish: 'give me a big help',
      pattern: '\\b(?:give|gives|gave|giving|given)\\s+(?:me|us|him|her|them)\\s+(?:a\\s+big|much|great)\\s+help\\b',
      idiomatic: ['be of great help to sb', 'help sb enormously'],
      category: 'chinglish',
      scenes: ['speaking', 'translation'],
      explanation: '英语不说 give sb a big help，应改用 help sb enormously 或 be of great help to sb。',
      example: {
        wrong: 'My mentor gave me a big help during the internship.',
        right: 'My mentor was of great help to me during the internship.'
      }
    },
    {
      id: 'ch-062',
      chinglish: 'spend time/money to do',
      pattern: '\\b(?:spend|spends|spent|spending)\\s+(?:a\\s+lot\\s+of\\s+|much\\s+|too\\s+much\\s+|more\\s+|hours\\s+of\\s+|their\\s+|my\\s+)?(?:time|money|hours|years)\\s+to\\s+[a-z]+\\b',
      idiomatic: ['spend time/money doing sth', 'spend money on sth'],
      category: 'syntax',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'spend time/money 后应接动名词 doing 或 on sth，不接不定式 to do。',
      example: {
        wrong: 'Many teenagers spend too much time to play video games.',
        right: 'Many teenagers spend too much time playing video games.'
      }
    },
    {
      id: 'ch-063',
      chinglish: 'welcome to come to',
      pattern: '\\bwelcome\\s+to\\s+come\\s+to\\b',
      idiomatic: ['welcome to ...', 'you are welcome to visit ...'],
      category: 'chinglish',
      scenes: ['speaking', 'translation'],
      explanation: 'welcome to 后直接接地点，加 come to 属于中文“欢迎来到”的冗余直译。',
      example: {
        wrong: 'Welcome to come to my hometown in autumn.',
        right: 'Welcome to my hometown in autumn.'
      }
    },
    {
      id: 'ch-064',
      chinglish: 'I am agree / he is agree',
      pattern: '\\b(?:I\\s+am|you\\s+are|we\\s+are|they\\s+are|he\\s+is|she\\s+is)\\s+agree\\b',
      idiomatic: ['I agree', 'he agrees', 'I am in agreement'],
      category: 'tense',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: 'agree 本身是动词，不能与 be 动词连用成 am/is/are agree。',
      example: {
        wrong: 'I am agree with the idea of banning single-use plastics.',
        right: 'I agree with the idea of banning single-use plastics.'
      }
    },
    {
      id: 'ch-065',
      chinglish: 'it is worth to do',
      pattern: '\\bworth\\s+to\\s+[a-z]+\\b',
      idiomatic: ['worth doing', 'worthwhile to do'],
      category: 'syntax',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'be worth 后接动名词 doing（如 worth visiting），不能直接接 to do。',
      example: {
        wrong: 'The national museum is definitely worth to visit.',
        right: 'The national museum is definitely worth visiting.'
      }
    },
    {
      id: 'ch-066',
      chinglish: 'avoid to do',
      pattern: '\\bavoid(?:s|ed|ing)?\\s+to\\s+[a-z]+\\b',
      idiomatic: ['avoid doing sth'],
      category: 'syntax',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'avoid 后必须接动名词 doing，不能接不定式 to do。',
      example: {
        wrong: 'Drivers should avoid to use phones on the motorway.',
        right: 'Drivers should avoid using phones on the motorway.'
      }
    },
    {
      id: 'ch-067',
      chinglish: 'suggest sb to do',
      pattern: '\\bsuggest(?:s|ed|ing)?\\s+(?:me|him|her|us|them|people|students|governments)\\s+to\\s+[a-z]+\\b',
      idiomatic: ['suggest that sb (should) do', 'advise sb to do'],
      category: 'syntax',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'suggest 不能用于 suggest sb to do，应改为 suggest that sb (should) do 或 advise sb to do。',
      example: {
        wrong: 'Teachers suggest students to review notes daily.',
        right: 'Teachers advise students to review notes daily.'
      }
    },
    {
      id: 'ch-068',
      chinglish: 'hope sb to do',
      pattern: '\\bhope(?:s|d)?\\s+(?:me|him|her|us|them|you|people|students)\\s+to\\s+[a-z]+\\b',
      idiomatic: ['hope that sb will do', 'expect sb to do'],
      category: 'syntax',
      scenes: ['speaking', 'writing', 'translation'],
      explanation: 'hope 不能直接接 sb to do，应改为 hope that sb will do 或 expect sb to do。',
      example: {
        wrong: 'My parents hope me to become a doctor.',
        right: 'My parents hope that I will become a doctor.'
      }
    },
    {
      id: 'ch-069',
      chinglish: 'make sb to do',
      pattern: '\\bmak(?:e|es|ing|e\\s+them|e\\s+us)\\s+(?:me|him|her|us|them|people|students|children)\\s+to\\s+(?:do|be|have|go|work|study|feel|become|think|learn|spend|stay)\\b',
      idiomatic: ['make sb do sth', 'force sb to do sth'],
      category: 'syntax',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: '使役动词 make 在主动语态中用 make sb do，省略不定式符号 to。',
      example: {
        wrong: 'Strict deadlines make students to work more efficiently.',
        right: 'Strict deadlines make students work more efficiently.'
      }
    },
    {
      id: 'ch-070',
      chinglish: 'waste time/money to do',
      pattern: '\\bwast(?:e|es|ed|ing)\\s+(?:a\\s+lot\\s+of\\s+|much\\s+|too\\s+much\\s+|their\\s+|our\\s+)?(?:time|money)\\s+to\\s+[a-z]+\\b',
      idiomatic: ['waste time/money doing sth', 'waste money on sth'],
      category: 'syntax',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'waste time/money 后应接动名词 doing，不用不定式 to do。',
      example: {
        wrong: 'Consumers often waste money to buy unnecessary gadgets.',
        right: 'Consumers often waste money buying unnecessary gadgets.'
      }
    },
    {
      id: 'ch-071',
      chinglish: 'rise the price / rise taxes',
      pattern: '\\bris(?:e|es|ing)\\s+(?:the\\s+)?(?:price|prices|tax|taxes|salary|salaries|cost|costs|awareness|standard|standards)\\b',
      idiomatic: ['raise prices', 'raise awareness', 'increase taxes'],
      category: 'pos',
      scenes: ['writing', 'translation'],
      explanation: 'rise 是不及物动词（自行上升），后接宾语表示“提高……”必须用及物动词 raise。',
      example: {
        wrong: 'The government may rise taxes on sugary drinks.',
        right: 'The government may raise taxes on sugary drinks.'
      }
    },
    {
      id: 'ch-072',
      chinglish: 'despite of',
      pattern: '\\bdespite\\s+of\\b',
      idiomatic: ['despite', 'in spite of'],
      category: 'preposition',
      scenes: ['writing', 'speaking', 'translation'],
      explanation: 'despite 本身即介词，不能加 of；要加 of 请用 in spite of。',
      example: {
        wrong: 'Despite of the tight budget, the clinic expanded its services.',
        right: 'Despite the tight budget, the clinic expanded its services.'
      }
    }
  ]

  const byId = Object.freeze(
    ENTRIES.reduce((acc, item) => {
      acc[item.id] = item
      return acc
    }, Object.create(null))
  )

  function filterByScene(scene) {
    if (!scene || scene === 'all') return ENTRIES.slice()
    return ENTRIES.filter(e => Array.isArray(e.scenes) && e.scenes.includes(scene))
  }

  function filterByCategory(category) {
    if (!category) return ENTRIES.slice()
    return ENTRIES.filter(e => e.category === category)
  }

  return Object.freeze({
    version: '1.0.0',
    count: ENTRIES.length,
    entries: Object.freeze(ENTRIES),
    byId,
    filterByScene,
    filterByCategory
  })
})
