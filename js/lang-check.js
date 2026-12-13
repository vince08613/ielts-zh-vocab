/* Unified IELTS language check engine (pure functions, UMD isomorphic for browser & Node).
   Site-wide 10-category error standard for translation, speaking, and writing.
   Integrates data/chinglish-bank.js seamlessly with graceful degradation if unloaded. */
(function (root, factory) {
  let defaultBank = null
  if (typeof module === 'object' && module.exports) {
    try {
      defaultBank = require('../data/chinglish-bank.js')
    } catch (_) {
      defaultBank = null
    }
    module.exports = factory(() => defaultBank)
  } else {
    const getBrowserBank = () =>
      (root.VocabApp && root.VocabApp.chinglishBank) || root.CHINGLISH_BANK || null
    const api = factory(getBrowserBank)
    root.VocabApp = root.VocabApp || {}
    root.VocabApp.langCheck = api
  }
})(typeof self !== 'undefined' ? self : this, (getDefaultBank) => {
  'use strict'

  /* ---------- 1. Unified 10-category standard ---------- */

  const CATEGORIES = Object.freeze([
    Object.freeze({ key: 'pos', zh: '词性误用', description: '名词/动词/形容词/副词词性混用或易混词误用' }),
    Object.freeze({ key: 'preposition', zh: '介词搭配', description: '动词、形容词或名词后的介词漏用、多用或错用' }),
    Object.freeze({ key: 'article', zh: '冠词误用', description: 'a/an 发音匹配错误或定冠词 the 冗余/误用' }),
    Object.freeze({ key: 'number', zh: '单复数与可数性', description: '不可数名词复数化、量词搭配错误或单复数不一致' }),
    Object.freeze({ key: 'tense', zh: '时态与动词形式', description: '助动词/情态动词后动词形式错误或明显时态错配' }),
    Object.freeze({ key: 'collocation', zh: '固定搭配', description: '动宾、形名等高频习惯搭配不地道或误配' }),
    Object.freeze({ key: 'chinglish', zh: '中式英语', description: '受中文语序或字面直译影响的不地道表达' }),
    Object.freeze({ key: 'register', zh: '语域与文体', description: '学术写作中出现口语缩略、俚语或套话模板' }),
    Object.freeze({ key: 'syntax', zh: '句法与主谓一致', description: '主谓不一致、双比较级、非谓语及句法结构错误' }),
    Object.freeze({ key: 'spelling', zh: '拼写错误', description: '雅思高频易错词拼写失误' })
  ])

  const CATEGORY_KEYS = Object.freeze(CATEGORIES.map(c => c.key))
  const CATEGORY_MAP = Object.freeze(
    CATEGORIES.reduce((acc, c, idx) => {
      acc[c.key] = Object.freeze({ key: c.key, zh: c.zh, description: c.description, order: idx })
      return acc
    }, Object.create(null))
  )

  /* ---------- 2. Lexicons & rule tables ---------- */

  const POS_FAMILIES = Object.freeze([
    { noun: 'success', adj: 'successful', example: 'She became successful after years of steady effort.' },
    { noun: 'importance', adj: 'important', example: 'Regular sleep is important for long-term memory.' },
    { noun: 'convenience', adj: 'convenient', example: 'Online banking is convenient for busy commuters.' },
    { noun: 'safety', adj: 'safe', example: 'The neighbourhood is safe to walk through at night.' },
    { noun: 'difficulty', adj: 'difficult', example: 'Balancing study and part-time work can be difficult.' },
    { noun: 'health', adj: 'healthy', example: 'A balanced diet keeps children healthy.' },
    { noun: 'popularity', adj: 'popular', example: 'Cycling has become popular in many European cities.' },
    { noun: 'necessity', adj: 'necessary', example: 'Clear regulations are necessary to protect consumers.' },
    { noun: 'responsibility', adj: 'responsible', example: 'Local councils are responsible for waste collection.' },
    { noun: 'independence', adj: 'independent', example: 'Studying abroad helps teenagers become more independent.' },
    { noun: 'confidence', adj: 'confident', example: 'She sounded confident throughout the interview.' },
    { noun: 'efficiency', adj: 'efficient', example: 'Modern heat pumps are far more efficient than older boilers.' },
    { noun: 'danger', adj: 'dangerous', example: 'Driving in dense fog is extremely dangerous.' },
    { noun: 'difference', adj: 'different', example: 'Their approaches to urban planning are quite different.' },
    { noun: 'patience', adj: 'patient', example: 'Teachers need to remain patient with young learners.' },
    { noun: 'silence', adj: 'silent', example: 'The reading room stayed completely silent.' },
    { noun: 'absence', adj: 'absent', example: 'Several students were absent because of the flu.' },
    { noun: 'presence', adj: 'present', example: 'All committee members were present at the briefing.' },
    { noun: 'intelligence', adj: 'intelligent', example: 'Dolphins are remarkably intelligent marine animals.' },
    { noun: 'violence', adj: 'violent', example: 'The storm became violent shortly after midnight.' },
    { noun: 'relevance', adj: 'relevant', example: 'Every example in your essay should be relevant to the prompt.' },
    { noun: 'significance', adj: 'significant', example: 'The drop in air pollution was statistically significant.' },
    { noun: 'tolerance', adj: 'tolerant', example: 'Multicultural cities tend to be more tolerant of diversity.' },
    { noun: 'ignorance', adj: 'ignorant', example: 'Many consumers remain ignorant of how their data is stored.' },
    { noun: 'elegance', adj: 'elegant', example: 'The restored library looks simple yet elegant.' },
    { noun: 'brilliance', adj: 'brilliant', example: 'Her solution to the scheduling bottleneck was brilliant.' },
    { noun: 'abundance', adj: 'abundant', example: 'Clean water is no longer abundant in several dry regions.' },
    { noun: 'reluctance', adj: 'reluctant', example: 'Small firms are often reluctant to invest in unproven tools.' },
    { noun: 'obedience', adj: 'obedient', example: 'A well-trained guide dog stays calm and obedient in crowds.' },
    { noun: 'diligence', adj: 'diligent', example: 'He was diligent in checking every calculation.' },
    { noun: 'fluency', adj: 'fluent', example: 'After two years in Madrid, she became fluent in Spanish.' },
    { noun: 'urgency', adj: 'urgent', example: 'Upgrading the drainage network is urgent before the monsoon.' },
    { noun: 'accuracy', adj: 'accurate', example: 'The forecast turned out to be surprisingly accurate.' },
    { noun: 'adequacy', adj: 'adequate', example: 'Current funding is barely adequate for rural clinics.' },
    { noun: 'privacy', adj: 'private', example: 'Medical records should remain strictly private.' },
    { noun: 'intimacy', adj: 'intimate', example: 'The small theatre feels warm and intimate.' },
    { noun: 'literacy', adj: 'literate', example: 'Most young adults today are digitally literate.' },
    { noun: 'frequency', adj: 'frequent', example: 'Train delays were frequent during the winter.' },
    { noun: 'consistency', adj: 'consistent', example: 'The referee was consistent in applying the rules.' },
    { noun: 'persistence', adj: 'persistent', example: 'She remained persistent despite early setbacks.' },
    { noun: 'resilience', adj: 'resilient', example: 'Coastal ecosystems must be resilient to rising sea levels.' },
    { noun: 'competence', adj: 'competent', example: 'Every technician on the team is highly competent.' },
    { noun: 'excellence', adj: 'excellent', example: 'The museum offers excellent facilities for families.' },
    { noun: 'innocence', adj: 'innocent', example: 'The investigation proved that the contractor was innocent.' },
    { noun: 'prominence', adj: 'prominent', example: 'Climate policy has become prominent in recent elections.' },
    { noun: 'permanence', adj: 'permanent', example: 'The temporary bridge is not permanent.' },
    { noun: 'transparency', adj: 'transparent', example: 'Public procurement processes should be transparent.' },
    { noun: 'flexibility', adj: 'flexible', example: 'Remote schedules are more flexible for working parents.' },
    { noun: 'stability', adj: 'stable', example: 'Energy prices have remained relatively stable this quarter.' },
    { noun: 'reliability', adj: 'reliable', example: 'Public buses are reliable enough for daily commuting.' },
    { noun: 'availability', adj: 'available', example: 'Fresh produce is widely available at local markets.' },
    { noun: 'sustainability', adj: 'sustainable', example: 'Solar microgrids are sustainable for island communities.' },
    { noun: 'affordability', adj: 'affordable', example: 'Housing near the centre is rarely affordable for graduates.' },
    { noun: 'accessibility', adj: 'accessible', example: 'All station platforms should be accessible to wheelchair users.' },
    { noun: 'compatibility', adj: 'compatible', example: 'The new charger is compatible with older models.' },
    { noun: 'credibility', adj: 'credible', example: 'The witness gave a clear and credible account.' },
    { noun: 'visibility', adj: 'visible', example: 'The mountain peak is visible from the harbour on clear days.' },
    { noun: 'vulnerability', adj: 'vulnerable', example: 'Elderly residents are particularly vulnerable during heatwaves.' },
    { noun: 'capability', adj: 'capable', example: 'The software is capable of processing large datasets.' },
    { noun: 'feasibility', adj: 'feasible', example: 'Building a tunnel under the river is technically feasible.' },
    { noun: 'profitability', adj: 'profitable', example: 'The café became profitable within its second year.' },
    { noun: 'adaptability', adj: 'adaptable', example: 'Graduates who are adaptable handle career shifts better.' },
    { noun: 'predictability', adj: 'predictable', example: 'The outcome of the match was fairly predictable.' },
    { noun: 'productivity', adj: 'productive', example: 'Short breaks help employees stay productive.' },
    { noun: 'creativity', adj: 'creative', example: 'Children are naturally creative when given open-ended toys.' },
    { noun: 'sensitivity', adj: 'sensitive', example: 'Marine habitats are sensitive to slight temperature shifts.' },
    { noun: 'objectivity', adj: 'objective', example: 'Journalists are expected to remain objective.' },
    { noun: 'authenticity', adj: 'authentic', example: 'The street food in that district tastes truly authentic.' },
    { noun: 'simplicity', adj: 'simple', example: 'The registration form is refreshingly simple.' },
    { noun: 'complexity', adj: 'complex', example: 'Urban housing shortages are deeply complex.' },
    { noun: 'generosity', adj: 'generous', example: 'Our neighbours were very generous with their time.' },
    { noun: 'curiosity', adj: 'curious', example: 'Young pupils are naturally curious about how machines work.' },
    { noun: 'maturity', adj: 'mature', example: 'She is remarkably mature for her age.' },
    { noun: 'security', adj: 'secure', example: 'The payment portal is completely secure.' },
    { noun: 'clarity', adj: 'clear', example: 'The exam instructions were clear and concise.' },
    { noun: 'scarcity', adj: 'scarce', example: 'Skilled nurses are increasingly scarce in rural clinics.' },
    { noun: 'prosperity', adj: 'prosperous', example: 'The port town grew prosperous through maritime trade.' },
    { noun: 'diversity', adj: 'diverse', example: 'The student body is culturally diverse.' },
    { noun: 'hostility', adj: 'hostile', example: 'The desert climate is hostile to most crops.' },
    { noun: 'fertility', adj: 'fertile', example: 'The river valley is extraordinarily fertile.' },
    { noun: 'modesty', adj: 'modest', example: 'Despite winning the prize, he remained modest.' },
    { noun: 'honesty', adj: 'honest', example: 'It is always better to be honest about project delays.' },
    { noun: 'loyalty', adj: 'loyal', example: 'Local shoppers remain loyal to independent bakeries.' },
    { noun: 'cruelty', adj: 'cruel', example: 'Keeping wild animals in tiny cages is cruel.' },
    { noun: 'anxiety', adj: 'anxious', example: 'Many candidates feel anxious before the speaking test.' },
    { noun: 'happiness', adj: 'happy', example: 'She looked genuinely happy with the results.' },
    { noun: 'sadness', adj: 'sad', example: 'The ending of the documentary was unexpectedly sad.' },
    { noun: 'kindness', adj: 'kind', example: 'The hotel staff were exceptionally kind to us.' },
    { noun: 'weakness', adj: 'weak', example: 'The evidence for that claim remains weak.' },
    { noun: 'usefulness', adj: 'useful', example: 'Bilingual dictionaries are useful for checking collocations.' },
    { noun: 'harmfulness', adj: 'harmful', example: 'Excessive screen time before bed can be harmful.' },
    { noun: 'carelessness', adj: 'careless', example: 'Rushing through the reading test makes candidates careless.' },
    { noun: 'effectiveness', adj: 'effective', example: 'Targeted subsidies are more effective than blanket grants.' },
    { noun: 'competitiveness', adj: 'competitive', example: 'Entry-level graduate jobs are highly competitive.' },
    { noun: 'attractiveness', adj: 'attractive', example: 'Lower tuition fees make the programme attractive.' },
    { noun: 'awareness', adj: 'aware', example: 'Consumers are increasingly aware of packaging waste.' }
  ])

  const IRREGULAR_PAST_TO_BASE = Object.freeze({
    went: 'go', saw: 'see', took: 'take', bought: 'buy', made: 'make', ate: 'eat',
    came: 'come', gave: 'give', knew: 'know', wrote: 'write', spoke: 'speak', felt: 'feel',
    left: 'leave', met: 'meet', found: 'find', got: 'get', told: 'tell', thought: 'think',
    became: 'become', began: 'begin', broke: 'break', chose: 'choose', drove: 'drive',
    fell: 'fall', flew: 'fly', forgot: 'forget', grew: 'grow', heard: 'hear', held: 'hold',
    kept: 'keep', led: 'lead', lost: 'lose', paid: 'pay', ran: 'run', said: 'say',
    sent: 'send', sat: 'sit', slept: 'sleep', spent: 'spend', stood: 'stand',
    taught: 'teach', understood: 'understand', won: 'win', had: 'have', did: 'do'
  })

  const PAST_NOT_PP_TO_PP = Object.freeze({
    went: 'gone', saw: 'seen', took: 'taken', wrote: 'written', spoke: 'spoken',
    broke: 'broken', chose: 'chosen', drove: 'driven', ate: 'eaten', fell: 'fallen',
    flew: 'flown', forgot: 'forgotten', gave: 'given', grew: 'grown', knew: 'known',
    ran: 'run', began: 'begun', drank: 'drunk', sang: 'sung', swam: 'swum'
  })

  const UNCOUNTABLE_PLURALS = Object.freeze({
    informations: 'information',
    advices: 'advice',
    equipments: 'equipment',
    knowledges: 'knowledge',
    furnitures: 'furniture',
    homeworks: 'homework',
    researches: 'research',
    luggages: 'luggage',
    baggages: 'baggage',
    traffics: 'traffic',
    softwares: 'software',
    hardwares: 'hardware',
    evidences: 'evidence',
    feedbacks: 'feedback'
  })

  const SINGULAR_TO_PLURAL = Object.freeze({
    reason: 'reasons', problem: 'problems', issue: 'issues', way: 'ways',
    student: 'students', factor: 'factors', benefit: 'benefits', advantage: 'advantages',
    drawback: 'drawbacks', challenge: 'challenges', country: 'countries', city: 'cities',
    cause: 'causes', solution: 'solutions', method: 'methods', example: 'examples',
    aspect: 'aspects', place: 'places', book: 'books', movie: 'movies',
    film: 'films', song: 'songs', friend: 'friends'
  })

  const CONTRACTION_EXPANSIONS = Object.freeze({
    "don't": 'do not', "can't": 'cannot', "won't": 'will not', "isn't": 'is not',
    "aren't": 'are not', "doesn't": 'does not', "didn't": 'did not', "shouldn't": 'should not',
    "wouldn't": 'would not', "couldn't": 'could not', "haven't": 'have not', "hasn't": 'has not',
    "it's": 'it is', "that's": 'that is', "there's": 'there is', "they're": 'they are',
    "we're": 'we are', "i'm": 'I am', "you're": 'you are', "wasn't": 'was not', "weren't": 'were not'
  })

  const SPELLING_DICT = Object.freeze({
    goverment: 'government',
    enviroment: 'environment',
    definately: 'definitely',
    seperate: 'separate',
    occured: 'occurred',
    recieve: 'receive',
    beleive: 'believe',
    accomodate: 'accommodate',
    acheive: 'achieve',
    arguement: 'argument',
    begining: 'beginning',
    bussiness: 'business',
    busness: 'business',
    calender: 'calendar',
    commitee: 'committee',
    completly: 'completely',
    concious: 'conscious',
    develope: 'develop',
    diffrent: 'different',
    embarass: 'embarrass',
    existance: 'existence',
    experiance: 'experience',
    foriegn: 'foreign',
    freind: 'friend',
    grammer: 'grammar',
    happend: 'happened',
    immediatly: 'immediately',
    independant: 'independent',
    knowlege: 'knowledge',
    maintenence: 'maintenance',
    neccessary: 'necessary',
    necesary: 'necessary',
    noticable: 'noticeable',
    occassion: 'occasion',
    oppertunity: 'opportunity',
    persue: 'pursue',
    posession: 'possession',
    prefered: 'preferred',
    priviledge: 'privilege',
    proffessional: 'professional',
    publically: 'publicly',
    recommand: 'recommend',
    reccomend: 'recommend',
    refered: 'referred',
    relavant: 'relevant',
    religous: 'religious',
    remeber: 'remember',
    resposible: 'responsible',
    rythm: 'rhythm',
    scedule: 'schedule',
    sence: 'sense',
    succesful: 'successful',
    successfull: 'successful',
    suprise: 'surprise',
    tecnology: 'technology',
    techonology: 'technology',
    therefor: 'therefore',
    thier: 'their',
    tommorow: 'tomorrow',
    tomorow: 'tomorrow',
    truely: 'truly',
    untill: 'until',
    wierd: 'weird',
    writting: 'writing',
    alot: 'a lot',
    athough: 'although',
    becuase: 'because',
    benifit: 'benefit',
    changable: 'changeable',
    collegue: 'colleague',
    equiptment: 'equipment',
    explaination: 'explanation',
    greatful: 'grateful',
    nowdays: 'nowadays',
    occurence: 'occurrence',
    performace: 'performance',
    strenght: 'strength',
    unfortunatly: 'unfortunately'
  })

  const PREP_COLLOCATIONS = Object.freeze([
    /* --- Verb + Preposition (64) --- */
    { id: 'prep-depend-in', re: /\b(depend(?:s|ed|ing)?)\s+(?:in|at|of|from)\b/gi, suggest: (_, v) => `${v} on`, explanation: 'depend 固定搭配介词 on / upon。', example: 'Urban commuters depend on reliable train schedules.' },
    { id: 'prep-rely-in', re: /\b(rel(?:y|ies|ied|ying))\s+(?:in|at|of|from)\b/gi, suggest: (_, v) => `${v} on`, explanation: 'rely 固定搭配介词 on / upon。', example: 'Rural hospitals rely on government funding.' },
    { id: 'prep-focus-in', re: /\b(focus(?:es|ed|ing)?)\s+(?:in|at|about|to)\b/gi, suggest: (_, v) => `${v} on`, explanation: 'focus 固定搭配介词 on。', example: 'The report focuses on renewable energy.' },
    { id: 'prep-concentrate-in', re: /\b(concentrat(?:e|es|ed|ing))\s+(?:in|at|about|to)\b/gi, suggest: (_, v) => `${v} on`, explanation: 'concentrate 固定搭配介词 on。', example: 'Students need quiet spaces to concentrate on their studies.' },
    { id: 'prep-insist-in', re: /\b(insist(?:s|ed|ing)?)\s+(?:in|at|to|about)\b/gi, suggest: (_, v) => `${v} on`, explanation: 'insist 表示“坚持”固定搭配介词 on。', example: 'The committee insisted on stricter safety inspections.' },
    { id: 'prep-spend-in', re: /\b(spend(?:s|ing)?|spent)\s+(?:a\s+lot\s+of\s+|much\s+|more\s+|less\s+|too\s+much\s+)?(?:money|funds|budget|resources|hours)\s+in\s+(?:the\s+|a\s+|new\s+|public\s+|digital\s+)?[a-z]+\b/gi, suggest: m => m.replace(/\bin\b/i, 'on'), explanation: 'spend money/time on sth 表示“在某物上花费金钱/时间”。', example: 'Cities should spend more money on public transport.' },
    { id: 'prep-count-in', re: /\b(count(?:s|ed|ing)?)\s+in\s+(?:the\s+|their\s+|our\s+|local\s+)?(support|help|government|friends|team)\b/gi, suggest: m => m.replace(/\bin\b/i, 'on'), explanation: 'count on 表示“指望/依靠”，不用 in。', example: 'Small businesses count on steady local demand.' },
    { id: 'prep-congratulate-for', re: /\b(congratulat(?:e|es|ed|ing))\s+(?:him|her|them|you|us|the\s+team)\s+for\b/gi, suggest: m => m.replace(/\bfor$/i, 'on'), explanation: 'congratulate sb on sth 固定搭配介词 on，不用 for。', example: 'We congratulated her on winning the scholarship.' },
    { id: 'prep-comment-about', re: /\b(comment(?:s|ed|ing)?)\s+(?:about|for)\b/gi, suggest: (_, v) => `${v} on`, explanation: 'comment 固定搭配介词 on。', example: 'The minister declined to comment on the proposal.' },
    { id: 'prep-agree-to-person', re: /\b(agre(?:e|es|ed|ing))\s+(?:to|on)\s+(me|him|her|us|them|you|the\s+author|experts|scientists)\b/gi, suggest: (_, v, p) => `${v} with ${p}`, explanation: '表示“同意某人的观点”固定搭配为 agree with sb。', example: 'I completely agree with the author on this point.' },
    { id: 'prep-complain-for', re: /\b(complain(?:s|ed|ing)?)\s+(?:for|on|in)\b/gi, suggest: (_, v) => `${v} about`, explanation: 'complain 表示“抱怨某事”固定搭配介词 about。', example: 'Residents frequently complain about traffic noise.' },
    { id: 'prep-worry-for', re: /\b(worr(?:y|ies|ied|ying))\s+(?:for|on|in)\b/gi, suggest: (_, v) => `${v} about`, explanation: 'worry 固定搭配介词 about。', example: 'Parents often worry about online privacy.' },
    { id: 'prep-care-to-noun', re: /\b(car(?:e|es|ed|ing))\s+on\b/gi, suggest: (_, v) => `${v} about`, explanation: '表示“关心/在意”应使用 care about，不用 care on。', example: 'Young consumers care deeply about sustainability.' },
    { id: 'prep-talk-on-topic', re: /\b(talk(?:s|ed|ing)?)\s+for\s+(?:the\s+|this\s+)?(issue|problem|topic|policy|plan)\b/gi, suggest: m => m.replace(/\bfor\b/i, 'about'), explanation: '表示“谈论某事”用 talk about，不用 talk for。', example: 'We talked about the new recycling policy.' },
    { id: 'prep-hear-of-letter', re: /\b(hear(?:s|ing)?|heard)\s+by\s+(me|him|her|them|you|us|my\s+friend)\b/gi, suggest: (_, v, p) => `${v} from ${p}`, explanation: '表示“收到某人来信/消息”用 hear from sb。', example: 'I have not heard from my former classmate in months.' },
    { id: 'prep-accuse-for', re: /\b(accus(?:e|es|ed|ing))\s+(?:him|her|them|the\s+company|officials)\s+(?:for|with)\b/gi, suggest: m => m.replace(/\b(?:for|with)$/i, 'of'), explanation: 'accuse sb of sth 固定搭配介词 of，不用 for/with。', example: 'Critics accused the firm of ignoring safety rules.' },
    { id: 'prep-approve-for', re: /\b(approv(?:e|es|ed|ing))\s+(?:for|with|on)\b/gi, suggest: (_, v) => `${v} of`, explanation: 'approve 表示“赞成”时固定搭配介词 of。', example: 'Most parents approve of limiting late-night gaming.' },
    { id: 'prep-consist-on', re: /\b(consist(?:s|ed|ing)?)\s+(?:on|in|with|by)\b/gi, suggest: (_, v) => `${v} of`, explanation: '“由……组成”固定搭配是 consist of，不用 on/with。', example: 'The exam consists of four separate sections.' },
    { id: 'prep-remind-about-of', re: /\b(remind(?:s|ed|ing)?)\s+(?:me|him|her|us|them)\s+for\b/gi, suggest: m => m.replace(/\bfor$/i, 'of'), explanation: 'remind sb of sth 表示“使某人想起”，不用 for。', example: 'That song always reminds me of my hometown.' },
    { id: 'prep-warn-for', re: /\b(warn(?:s|ed|ing)?)\s+(?:us|them|people|residents|consumers)\s+for\b/gi, suggest: m => m.replace(/\bfor$/i, 'of'), explanation: 'warn sb of/about sth 表示“警告某人注意”，不用 for。', example: 'Doctors warned residents of the heatwave risk.' },
    { id: 'prep-dispose-out', re: /\b(dispos(?:e|es|ed|ing))\s+(?:for|with|from)\b/gi, suggest: (_, v) => `${v} of`, explanation: 'dispose of 表示“处理/丢弃”，固定搭配 of。', example: 'Hospitals must dispose of medical waste safely.' },
    { id: 'prep-suspect-for', re: /\b(suspect(?:s|ed|ing)?)\s+(?:him|her|them|the\s+firm)\s+for\b/gi, suggest: m => m.replace(/\bfor$/i, 'of'), explanation: 'suspect sb of sth 固定搭配介词 of。', example: 'Auditors suspected the contractor of overcharging.' },
    { id: 'prep-deprive-from', re: /\b(depriv(?:e|es|ed|ing))\s+(?:children|students|people|citizens|them)\s+from\b/gi, suggest: m => m.replace(/\bfrom$/i, 'of'), explanation: 'deprive sb of sth 固定搭配介词 of，不用 from。', example: 'Excessive homework can deprive children of free play.' },
    { id: 'prep-succeed-on', re: /\b(succeed(?:s|ed|ing)?)\s+(?:on|at|to)\b/gi, suggest: (_, v) => `${v} in`, explanation: 'succeed 表示“在某事上成功”固定搭配介词 in。', example: 'She succeeded in completing the marathon.' },
    { id: 'prep-participate-on', re: /\b(participat(?:e|es|ed|ing))\s+(?:on|at|to)\b/gi, suggest: (_, v) => `${v} in`, explanation: 'participate 固定搭配介词 in（participate in）。', example: 'Volunteers participate in weekly beach clean-ups.' },
    { id: 'prep-specialize-on', re: /\b(speciali[sz](?:e|es|ed|ing))\s+(?:on|at|for)\b/gi, suggest: (_, v) => `${v} in`, explanation: 'specialize/specialise 固定搭配介词 in。', example: 'The clinic specialises in sports injuries.' },
    { id: 'prep-result-to', re: /\b(result(?:s|ed|ing)?)\s+(?:to|into|on)\b/gi, suggest: (_, v) => `${v} in`, explanation: 'result in 表示“导致”，result from 表示“由……引起”，不用 result to/into。', example: 'Poor urban planning can result in severe congestion.' },
    { id: 'prep-believe-on', re: /\b(believ(?:e|es|ed|ing))\s+on\b/gi, suggest: (_, v) => `${v} in`, explanation: 'believe in 表示“相信/信奉”，不用 on。', example: 'Many educators believe in lifelong learning.' },
    { id: 'prep-engage-on', re: /\b(engag(?:e|es|ed|ing))\s+(?:on|at|to)\s+(?:physical|social|extracurricular|creative|outdoor|daily)\b/gi, suggest: m => m.replace(/\b(?:on|at|to)\b/i, 'in'), explanation: 'engage in 表示“参与/从事”，不用 on/at/to。', example: 'Teenagers should engage in regular physical activity.' },
    { id: 'prep-invest-on', re: /\b(invest(?:s|ed|ing)?)\s+(?:on|at|to)\b/gi, suggest: (_, v) => `${v} in`, explanation: 'invest 固定搭配介词 in（invest in）。', example: 'Governments should invest in public healthcare.' },
    { id: 'prep-persist-on', re: /\b(persist(?:s|ed|ing)?)\s+(?:on|at|to)\b/gi, suggest: (_, v) => `${v} in`, explanation: 'persist 表示“坚持不懈”固定搭配介词 in。', example: 'She persisted in practising every morning.' },
    { id: 'prep-arrive-to', re: /\barriv(?:e|es|ed|ing)\s+to\s+(?:the\s+)?[a-z]+\b/gi, suggest: m => m.replace(/\bto\b/i, 'at'), explanation: 'arrive 后接地点用 at（小地点）或 in（城市/国家），不能用 arrive to。', example: 'The train arrived at the central station on time.' },
    { id: 'prep-aim-on', re: /\b(aim(?:s|ed|ing)?)\s+(?:on|in)\b/gi, suggest: (_, v) => `${v} at`, explanation: 'aim 固定搭配介词 at（aim at）。', example: 'The campaign is aimed at reducing plastic waste.' },
    { id: 'prep-laugh-on', re: /\b(laugh(?:s|ed|ing)?)\s+(?:on|to)\s+(me|him|her|them|us|mistakes)\b/gi, suggest: (_, v, o) => `${v} at ${o}`, explanation: 'laugh at 表示“嘲笑”，不用 on/to。', example: 'Classmates should never laugh at beginners.' },
    { id: 'prep-stare-on', re: /\b(star(?:e|es|ed|ing))\s+(?:on|to)\b/gi, suggest: (_, v) => `${v} at`, explanation: 'stare 固定搭配介词 at（stare at）。', example: 'Staring at a bright screen late at night disrupts sleep.' },
    { id: 'prep-suffer-of', re: /\b(suffer(?:s|ed|ing)?)\s+(?:of|with|by|in)\s+(?:chronic\s+|severe\s+|mental\s+|air\s+|noise\s+)?(stress|anxiety|pollution|insomnia|burnout|poverty|depression|shortages|congestion|diseases?|illness)\b/gi, suggest: m => m.replace(/\b(?:of|with|by|in)\b/i, 'from'), explanation: 'suffer 固定搭配介词 from（suffer from）。', example: 'Many commuters suffer from chronic stress.' },
    { id: 'prep-benefit-of', re: /\b(benefit(?:s|ed|ing)?)\s+(?:of|with|in|by)\s+(?:the\s+|this\s+|modern\s+|public\s+|free\s+|new\s+)?[a-z]+\b/gi, suggest: m => m.replace(/\b(?:of|with|in|by)\b/i, 'from'), explanation: '动词 benefit 固定搭配介词 from（benefit from）。', example: 'Local farmers benefit from improved irrigation.' },
    { id: 'prep-differ-with', re: /\b(differ(?:s|ed|ing)?)\s+(?:with|to|than)\b/gi, suggest: (_, v) => `${v} from`, explanation: 'differ 表示“与……不同”固定搭配介词 from。', example: 'Spoken English differs markedly from formal academic prose.' },
    { id: 'prep-prevent-to', re: /\b(prevent(?:s|ed|ing)?)\s+(?:people|students|children|drivers|them|us)\s+to\b/gi, suggest: m => m.replace(/\bto$/i, 'from'), explanation: 'prevent sb from doing sth 固定搭配介词 from，不用 to。', example: 'Strict laws prevent factories from dumping waste.' },
    { id: 'prep-protect-of', re: /\b(protect(?:s|ed|ing)?)\s+(?:children|wildlife|citizens|consumers|data|forests)\s+of\b/gi, suggest: m => m.replace(/\bof$/i, 'from'), explanation: 'protect sb/sth from sth 固定搭配介词 from，不用 of。', example: 'Coastal wetlands protect towns from storm surges.' },
    { id: 'prep-recover-of', re: /\b(recover(?:s|ed|ing)?)\s+(?:of|with|by)\b/gi, suggest: (_, v) => `${v} from`, explanation: 'recover 固定搭配介词 from（recover from）。', example: 'Tourism took two years to recover from the downturn.' },
    { id: 'prep-escape-of', re: /\b(escap(?:e|es|ed|ing))\s+of\b/gi, suggest: (_, v) => `${v} from`, explanation: 'escape from 表示“逃离”，不用 escape of。', example: 'City dwellers visit parks to escape from noise.' },
    { id: 'prep-graduate-in', re: /\b(graduat(?:e|es|ed|ing))\s+(?:in|at|of)\s+(?:the\s+|a\s+)?(university|college|high\s+school|school)\b/gi, suggest: m => m.replace(/\b(?:in|at|of)\b/i, 'from'), explanation: '表示“从某校毕业”固定搭配为 graduate from。', example: 'She graduated from university three years ago.' },
    { id: 'prep-stem-of', re: /\b(stem(?:s|med|ming)?)\s+(?:of|in|by)\b/gi, suggest: (_, v) => `${v} from`, explanation: 'stem from 表示“源于”，固定搭配 from。', example: 'Many urban problems stem from rapid population growth.' },
    { id: 'prep-refrain-of', re: /\b(refrain(?:s|ed|ing)?)\s+(?:of|to|with)\b/gi, suggest: (_, v) => `${v} from`, explanation: 'refrain from 表示“克制/避免”，固定搭配 from。', example: 'Drivers should refrain from checking their phones.' },
    { id: 'prep-contribute-in', re: /\b(contribut(?:e|es|ed|ing))\s+(?:in|on|for)\b/gi, suggest: (_, v) => `${v} to`, explanation: 'contribute 表示“有助于/导致”时固定搭配介词 to。', example: 'Green roofs contribute to lower indoor temperatures.' },
    { id: 'prep-refer-about', re: /\b(refer(?:s|red|ring)?)\s+(?:about|on|at)\b/gi, suggest: (_, v) => `${v} to`, explanation: 'refer 固定搭配介词 to（refer to）。', example: 'The chart refers to household spending in 2024.' },
    { id: 'prep-belong-of', re: /\b(belong(?:s|ed|ing)?)\s+(?:of|with|for)\b/gi, suggest: (_, v) => `${v} to`, explanation: 'belong 固定搭配介词 to（belong to）。', example: 'This historic square belongs to the whole community.' },
    { id: 'prep-object-against', re: /\b(object(?:s|ed|ing)?)\s+(?:against|with|for)\b/gi, suggest: (_, v) => `${v} to`, explanation: '动词 object 表示“反对”固定搭配介词 to。', example: 'Local residents objected to the noisy highway plan.' },
    { id: 'prep-adapt-with', re: /\b(adapt(?:s|ed|ing)?)\s+(?:with|for|in)\s+(?:the\s+|a\s+|new\s+|rapid\s+)?(environment|climate|culture|changes?|life|technology|society)\b/gi, suggest: m => m.replace(/\b(?:with|for|in)\b/i, 'to'), explanation: 'adapt to 表示“适应”，不用 with/for/in。', example: 'Workers must adapt to rapid technological change.' },
    { id: 'prep-adjust-with', re: /\b(adjust(?:s|ed|ing)?)\s+(?:with|in)\s+(?:the\s+|a\s+|new\s+)?(schedule|routine|life|climate|environment|changes?)\b/gi, suggest: m => m.replace(/\b(?:with|in)\b/i, 'to'), explanation: 'adjust to 表示“适应/调整以适应”，不用 with/in。', example: 'It took a month to adjust to the new schedule.' },
    { id: 'prep-devote-in', re: /\b(devot(?:e|es|ed|ing))\s+(?:time|energy|resources|efforts|more\s+time)\s+(?:in|for|on)\b/gi, suggest: m => m.replace(/\b(?:in|for|on)$/i, 'to'), explanation: 'devote ... to 固定搭配介词 to。', example: 'Schools should devote more time to critical thinking.' },
    { id: 'prep-subscribe-in', re: /\b(subscrib(?:e|es|ed|ing))\s+(?:in|for|on)\b/gi, suggest: (_, v) => `${v} to`, explanation: 'subscribe 固定搭配介词 to（subscribe to）。', example: 'Many households subscribe to streaming platforms.' },
    { id: 'prep-listen-bare', re: /\b(listen(?:s|ed|ing)?)\s+(music|the\s+radio|the\s+teacher|podcasts?|songs?)\b/gi, suggest: (_, v, obj) => `${v} to ${obj}`, explanation: 'listen 是不及物动词，接宾语时必须加介词 to。', example: 'I often listen to podcasts while commuting.' },
    { id: 'prep-wait-bare', re: /\b(wait(?:s|ed|ing)?)\s+(the\s+bus|the\s+train|the\s+result|me|him|her|us|them)\b/gi, suggest: (_, v, obj) => `${v} for ${obj}`, explanation: 'wait 表示“等待某人/某物”时须加介词 for（wait for）。', example: 'We waited for the train for twenty minutes.' },
    { id: 'prep-apply-to-job', re: /\b(appl(?:y|ies|ied|ying))\s+(?:to|in)\s+(?:a\s+|the\s+)?(job|visa|scholarship|grant|permit|position|loan)\b/gi, suggest: m => m.replace(/\b(?:to|in)\b/i, 'for'), explanation: '申请职位/签证/奖学金用 apply for，向机构申请才用 apply to。', example: 'She applied for a research grant last autumn.' },
    { id: 'prep-apologize-about', re: /\b(apologi[sz](?:e|es|ed|ing))\s+(?:about|of|on)\b/gi, suggest: (_, v) => `${v} for`, explanation: 'apologize/apologise 表示“因某事道歉”固定搭配介词 for。', example: 'The airline apologised for the unexpected delay.' },
    { id: 'prep-prepare-to-noun', re: /\b(prepar(?:e|es|ed|ing))\s+on\b(?!\s+(?:(?:mon|tues|wednes|thurs|fri|satur|sun)days?|site|time|the spot)\b)/gi, suggest: (_, v) => `${v} for`, explanation: 'prepare for 表示“为……做准备”，不用 prepare on。', example: 'Candidates should prepare for all four sections.' },
    { id: 'prep-account-of', re: /\b(account(?:s|ed|ing)?)\s+(?:of|to)\s+(?:over\s+|nearly\s+|about\s+)?\d+%\b/gi, suggest: m => m.replace(/\b(?:of|to)\b/i, 'for'), explanation: 'account for 表示“占（比例）/解释”，不用 of/to。', example: 'Transport accounts for nearly 30% of emissions.' },
    { id: 'prep-explain-me', re: /\b(explain(?:s|ed|ing)?)\s+(me|him|her|us|them)\b/gi, suggest: (_, v, obj) => `${v} to ${obj}`, explanation: 'explain 不能直接接人作宾语，须说 explain to sb。', example: 'The tutor explained the marking criteria to us.' },
    { id: 'prep-deal-about', re: /\b(deal(?:s|ing)?|dealt)\s+(?:about|for|on)\b/gi, suggest: (_, v) => `${v} with`, explanation: 'deal with 表示“处理/应对”，固定搭配 with。', example: 'Local authorities must deal with housing shortages.' },
    { id: 'prep-cope-about', re: /\b(cop(?:e|es|ed|ing))\s+(?:about|for|on|to)\b/gi, suggest: (_, v) => `${v} with`, explanation: 'cope with 表示“应对/克服”，固定搭配 with。', example: 'New graduates need skills to cope with workplace stress.' },
    { id: 'prep-comply-to', re: /\b(compl(?:y|ies|ied|ying))\s+(?:to|for|on)\b/gi, suggest: (_, v) => `${v} with`, explanation: 'comply with 表示“遵守”，固定搭配 with。', example: 'Factories must comply with environmental standards.' },
    { id: 'prep-interfere-on', re: /\b(interfer(?:e|es|ed|ing))\s+(?:on|to|at)\b/gi, suggest: (_, v) => `${v} with`, explanation: 'interfere with/in 表示“干扰/干涉”，不用 on/to/at。', example: 'Late-night noise can interfere with deep sleep.' },
    /* --- Adjective + Preposition (34) --- */
    { id: 'prep-aware-about', re: /\baware\s+(?:about|for|to|with)\b/gi, suggest: () => 'aware of', explanation: 'be aware of 固定搭配介词 of。', example: 'Shoppers are increasingly aware of carbon footprints.' },
    { id: 'prep-capable-for', re: /\bcapable\s+(?:for|to|in|with)\b/gi, suggest: () => 'capable of', explanation: '“有能力做……”固定搭配是 capable of，不用 for/to。', example: 'Modern batteries are capable of storing far more energy.' },
    { id: 'prep-afraid-for', re: /\bafraid\s+(?:for|about|from|with)\s+(?:the\s+|making\s+|failing\s+)?[a-z]+\b/gi, suggest: m => m.replace(/\b(?:for|about|from|with)\b/i, 'of'), explanation: 'afraid of 表示“害怕……”，固定搭配 of。', example: 'Learners should not be afraid of making mistakes.' },
    { id: 'prep-proud-for', re: /\bproud\s+(?:for|about|with|in)\b/gi, suggest: () => 'proud of', explanation: 'proud of 表示“为……感到自豪”，固定搭配 of。', example: 'She is proud of her hometown heritage.' },
    { id: 'prep-fond-for', re: /\bfond\s+(?:for|with|in|to)\b/gi, suggest: () => 'fond of', explanation: 'fond of 表示“喜爱”，固定搭配 of。', example: 'My grandfather is very fond of classical opera.' },
    { id: 'prep-tired-with', re: /\btired\s+(?:with|for|about)\s+(?:the\s+|daily\s+|constant\s+)?[a-z]+\b/gi, suggest: m => m.replace(/\b(?:with|for|about)\b/i, 'of'), explanation: 'tired of 表示“厌倦”，不用 with/for/about。', example: 'Many commuters are tired of long traffic jams.' },
    { id: 'prep-full-with', re: /\bfull\s+(?:with|by)\b/gi, suggest: () => 'full of', explanation: 'full of 表示“充满”，不用 with/by（filled with 才用 with）。', example: 'The street market was full of fresh seasonal fruit.' },
    { id: 'prep-short-for', re: /\bshort\s+in\s+(time|money|funds|staff|water|space|energy)\b/gi, suggest: (_, n) => `short of ${n}`, explanation: 'short of 表示“缺乏”，固定搭配 of。', example: 'Many rural clinics are short of experienced nurses.' },
    { id: 'prep-guilty-for', re: /\bguilty\s+(?:for|with|about)\b/gi, suggest: () => 'guilty of', explanation: 'guilty of 表示“犯有……罪/过错”，固定搭配 of。', example: 'The firm was found guilty of misleading customers.' },
    { id: 'prep-jealous-for', re: /\bjealous\s+(?:for|with|about|to)\b/gi, suggest: () => 'jealous of', explanation: 'jealous of 固定搭配介词 of。', example: 'Social media can make teenagers jealous of curated lifestyles.' },
    { id: 'prep-worthy-for', re: /\bworthy\s+(?:for|to|with)\b/gi, suggest: () => 'worthy of', explanation: 'worthy of 表示“值得……”，固定搭配 of。', example: 'This conservation project is worthy of public support.' },
    { id: 'prep-independent-from', re: /\bindependent\s+(?:with|to)\b/gi, suggest: () => 'independent of', explanation: 'independent of/from 表示“独立于”，不用 with/to。', example: 'Academic research should remain independent of commercial bias.' },
    { id: 'prep-interested-on', re: /\binterested\s+(?:on|at|about|for|to)\b/gi, suggest: () => 'interested in', explanation: 'interested in 固定搭配介词 in。', example: 'More graduates are interested in renewable engineering.' },
    { id: 'prep-involved-on', re: /\binvolved\s+(?:on|at|to|for)\b/gi, suggest: () => 'involved in', explanation: 'involved in 表示“参与/卷入”，固定搭配 in。', example: 'Local residents were involved in designing the park.' },
    { id: 'prep-rich-of', re: /\brich\s+(?:of|with)\s+(minerals|nutrients|vitamins|history|culture|resources|fibre|protein)\b/gi, suggest: (_, n) => `rich in ${n}`, explanation: 'rich in 表示“富含”，不用 of/with。', example: 'Leafy greens are rich in essential vitamins.' },
    { id: 'prep-experienced-on', re: /\bexperienced\s+(?:on|at|with)\s+(teaching|managing|handling|coding|research|design)\b/gi, suggest: (_, n) => `experienced in ${n}`, explanation: 'experienced in 表示“在……方面有经验”。', example: 'She is experienced in managing international teams.' },
    { id: 'prep-responsible-of', re: /\bresponsible\s+(?:of|to\s+the\s+problem|about)\b/gi, suggest: () => 'responsible for', explanation: '“对……负责”固定搭配是 responsible for，不用 of/about。', example: 'Municipalities are responsible for maintaining local roads.' },
    { id: 'prep-famous-of', re: /\bfamous\s+(?:of|by|with|in)\s+(?:its\s+|their\s+|his\s+|her\s+)?(cuisine|tea|architecture|bridges|gardens|music|scenery|beaches|markets|history)\b/gi, suggest: m => m.replace(/\b(?:of|by|with|in)\b/i, 'for'), explanation: 'famous for 表示“以……闻名”，不用 of/by/with。', example: 'The coastal town is famous for its seafood.' },
    { id: 'prep-suitable-to', re: /\bsuitable\s+(?:to|with|of)\s+(?:children|beginners|families|students|elderly|commuters|daily)\b/gi, suggest: m => m.replace(/\b(?:to|with|of)\b/i, 'for'), explanation: 'suitable for 表示“适合……”，固定搭配 for。', example: 'This textbook is suitable for intermediate learners.' },
    { id: 'prep-grateful-about', re: /\bgrateful\s+(?:about|of|with)\b/gi, suggest: () => 'grateful for', explanation: 'grateful for sth 表示“感激某事”，固定搭配 for。', example: 'I am deeply grateful for my mentor’s guidance.' },
    { id: 'prep-good-in', re: /\bgood\s+in\s+(math|maths|mathematics|English|science|sports|music|cooking|writing|swimming|drawing)\b/gi, suggest: (_, s) => `good at ${s}`, explanation: '“擅长某项技能/学科”固定搭配为 good at，不用 good in。', example: 'She is exceptionally good at mathematics.' },
    { id: 'prep-different-with', re: /\bdifferent\s+(?:with|of)\b/gi, suggest: () => 'different from', explanation: '“与……不同”地道搭配是 different from，不用 with/of。', example: 'Urban life is very different from life in a small village.' },
    { id: 'prep-absent-in', re: /\babsent\s+(?:in|of|at)\s+(?:the\s+)?(class|school|meeting|work|seminar)\b/gi, suggest: m => m.replace(/\b(?:in|of|at)\b/i, 'from'), explanation: 'absent from 表示“缺席”，固定搭配 from。', example: 'Two students were absent from the morning seminar.' },
    { id: 'prep-similar-with', re: /\bsimilar\s+(?:with|as|from)\b/gi, suggest: () => 'similar to', explanation: 'similar to 表示“与……相似”，不用 with/as。', example: 'This policy is similar to the one adopted in Sweden.' },
    { id: 'prep-accustomed-with', re: /\baccustomed\s+(?:with|for|in)\b/gi, suggest: () => 'accustomed to', explanation: 'accustomed to 表示“习惯于”，固定搭配 to。', example: 'Residents soon became accustomed to the quieter streets.' },
    { id: 'prep-addicted-with', re: /\baddicted\s+(?:with|in|on|for)\b/gi, suggest: () => 'addicted to', explanation: 'addicted to 表示“沉迷于”，固定搭配 to。', example: 'Some teenagers become addicted to short-form videos.' },
    { id: 'prep-committed-on', re: /\bcommitted\s+(?:on|for|with)\b/gi, suggest: () => 'committed to', explanation: 'committed to 表示“致力于”，固定搭配 to。', example: 'The council is committed to expanding cycle lanes.' },
    { id: 'prep-sensitive-for', re: /\bsensitive\s+(?:for|with|at)\b/gi, suggest: () => 'sensitive to', explanation: 'sensitive to 表示“对……敏感”，固定搭配 to。', example: 'Coral reefs are highly sensitive to ocean warming.' },
    { id: 'prep-opposed-against', re: /\bopposed\s+(?:against|with|for)\b/gi, suggest: () => 'opposed to', explanation: 'be opposed to 表示“反对”，固定搭配 to。', example: 'Many voters were opposed to raising fuel taxes.' },
    { id: 'prep-superior-than', re: /\b(superior|inferior)\s+than\b/gi, suggest: (_, w) => `${w} to`, explanation: 'superior/inferior 固定搭配介词 to，不用 than。', example: 'Rail travel is often superior to short-haul flights.' },
    { id: 'prep-harmful-for', re: /\bharmful\s+(?:for|with|against)\b/gi, suggest: () => 'harmful to', explanation: 'harmful to 表示“对……有害”，固定搭配 to。', example: 'Excessive noise is harmful to concentration.' },
    { id: 'prep-satisfied-about', re: /\bsatisfied\s+(?:about|of|for|in)\b/gi, suggest: () => 'satisfied with', explanation: 'satisfied with 表示“对……满意”，固定搭配 with。', example: 'Most commuters are satisfied with the new timetable.' },
    { id: 'prep-familiar-to-topic', re: /\bfamiliar\s+(?:about|in|of)\b/gi, suggest: () => 'familiar with', explanation: 'be familiar with sth 表示“熟悉某事”，不用 about/in/of。', example: 'Candidates should be familiar with the test format.' },
    { id: 'prep-keen-in', re: /\bkeen\s+(?:in|about|at|for)\b/gi, suggest: () => 'keen on', explanation: 'keen on 表示“热衷于”，固定搭配 on。', example: 'I am particularly keen on outdoor photography.' },
    /* --- Noun + Preposition (22) --- */
    { id: 'prep-solution-of', re: /\b(solutions?)\s+(?:of|for\s+solving)\s+(?:the\s+|this\s+|urban\s+|traffic\s+|housing\s+|environmental\s+)?(problem|issue|congestion|crisis|pollution|shortage)\b/gi, suggest: m => m.replace(/\b(?:of|for\s+solving)\b/i, 'to'), explanation: '“……的解决方案”固定搭配为 solution to，不用 solution of。', example: 'Expanding transit is a practical solution to urban congestion.' },
    { id: 'prep-answer-of', re: /\b(answers?)\s+of\s+(?:the\s+|this\s+)?(question|problem|riddle|exercise|test)\b/gi, suggest: m => m.replace(/\bof\b/i, 'to'), explanation: '“问题的答案”固定搭配为 answer to，不用 answer of。', example: 'The answer to this question lies in paragraph three.' },
    { id: 'prep-key-of', re: /\bthe\s+key\s+of\s+(success|happiness|learning|progress|productivity|health|solving)\b/gi, suggest: (_, n) => `the key to ${n}`, explanation: '“……的关键”固定搭配为 the key to，不用 of。', example: 'Consistency is the key to mastering a foreign language.' },
    { id: 'prep-access-of', re: /\baccess\s+(?:of|for|in)\s+(?:clean\s+|public\s+|higher\s+|quality\s+|affordable\s+|the\s+)?(water|education|healthcare|internet|housing|information|transport|data)\b/gi, suggest: m => m.replace(/\b(?:of|for|in)\b/i, 'to'), explanation: 'access 表示“获取/使用权”固定搭配介词 to（access to）。', example: 'Every child deserves access to quality education.' },
    { id: 'prep-attitude-about', re: /\b(attitudes?)\s+(?:about|for|against|on)\b/gi, suggest: (_, n) => `${n} towards`, explanation: 'attitude 表示“对……的态度”固定搭配 to / towards。', example: 'Public attitudes towards remote work have shifted.' },
    { id: 'prep-damage-on', re: /\bdamage\s+(?:on|for|against)\s+(?:the\s+|local\s+|marine\s+)?(environment|ecosystems?|health|property|buildings?|forests?|coral)\b/gi, suggest: m => m.replace(/\b(?:on|for|against)\b/i, 'to'), explanation: 'damage 表示“对……的损害”固定搭配介词 to（damage to）。', example: 'Unregulated mining causes lasting damage to ecosystems.' },
    { id: 'prep-threat-for', re: /\b(threats?)\s+(?:for|against|on)\s+(?:public\s+|global\s+|local\s+|marine\s+)?(health|security|biodiversity|wildlife|privacy|stability)\b/gi, suggest: m => m.replace(/\b(?:for|against|on)\b/i, 'to'), explanation: 'threat 表示“对……的威胁”固定搭配介词 to（threat to）。', example: 'Plastic pollution poses a serious threat to marine wildlife.' },
    { id: 'prep-approach-for', re: /\b(approach(?:es)?)\s+(?:of|for)\s+(teaching|learning|solving|managing|urban|education|healthcare)\b/gi, suggest: m => m.replace(/\b(?:of|for)\b/i, 'to'), explanation: '名词 approach 表示“……的方法”固定搭配介词 to（approach to）。', example: 'We need a more balanced approach to urban planning.' },
    { id: 'prep-barrier-for', re: /\b(barriers?)\s+(?:for|against)\s+(trade|entry|communication|learning|progress|growth)\b/gi, suggest: m => m.replace(/\b(?:for|against)\b/i, 'to'), explanation: 'barrier 表示“……的障碍”固定搭配介词 to（barrier to）。', example: 'High tuition fees remain a barrier to higher education.' },
    { id: 'prep-increase-of-noun', re: /\b(increase|decrease|rise|drop|decline|growth)\s+on\s+(?:the\s+)?(prices?|costs?|population|emissions?|crime|unemployment|spending|demand|temperatures?)\b/gi, suggest: (_, n, obj) => `${n} in ${obj}`, explanation: 'increase/decrease/rise/drop 后接变化对象用介词 in，不用 on。', example: 'There has been a sharp increase in housing costs.' },
    { id: 'prep-reason-of', re: /\b(reasons?)\s+of\s+(?:this|that|the\s+delay|the\s+decline|the\s+rise|failure|migration)\b/gi, suggest: m => m.replace(/\bof\b/i, 'for'), explanation: '“……的原因”固定搭配为 reason for，不用 reason of。', example: 'Economic opportunity is a major reason for migration.' },
    { id: 'prep-demand-of', re: /\bdemand\s+of\s+(energy|housing|water|electricity|skilled\s+workers|renewable\s+power|public\s+transport)\b/gi, suggest: (_, obj) => `demand for ${obj}`, explanation: '“对……的需求”固定搭配为 demand for，不用 demand of。', example: 'Global demand for clean energy continues to grow.' },
    { id: 'prep-cause-for', re: /\bthe\s+(main\s+|primary\s+|root\s+|leading\s+)?cause\s+for\s+(pollution|congestion|climate\s+change|stress|obesity|poverty|accidents)\b/gi, suggest: m => m.replace(/\bfor\b/i, 'of'), explanation: '“……的起因”固定搭配为 cause of，不用 cause for。', example: 'Vehicle exhaust is a leading cause of urban air pollution.' },
    { id: 'prep-evidence-for-noun', re: /\bevidence\s+about\s+(?:climate|global|long-term|economic)\b/gi, suggest: m => m.replace(/\babout\b/i, 'of'), explanation: '“……的证据”通常搭配 evidence of，不用 about。', example: 'Scientists found clear evidence of glacial retreat.' },
    { id: 'prep-lack-in', re: /\ba\s+lack\s+(?:in|for|on)\b/gi, suggest: () => 'a lack of', explanation: '“缺乏……”固定搭配为 a lack of，不用 in/for/on。', example: 'A lack of green space affects residents’ well-being.' },
    { id: 'prep-advantage-for', re: /\bthe\s+(main\s+|key\s+|major\s+)?advantage\s+on\b/gi, suggest: m => m.replace(/\bon$/i, 'of'), explanation: '“……的优势”固定搭配为 advantage of，不用 advantage on。', example: 'The main advantage of rail travel is punctuality.' },
    { id: 'prep-effect-to', re: /\b(effects?|impacts?|influences?)\s+(?:to|for|in)\s+(?:the\s+|our\s+|their\s+|public\s+|mental\s+|local\s+|human\s+)?(environment|health|economy|society|climate|children|students|sleep|behaviour|behavior)\b/gi, suggest: m => m.replace(/\b(?:to|for|in)\b/i, 'on'), explanation: 'effect / impact / influence 后接影响对象固定搭配介词 on。', example: 'Noise pollution has a negative impact on sleep quality.' },
    { id: 'prep-emphasis-in', re: /\bemphasis\s+(?:in|to|for|about)\b/gi, suggest: () => 'emphasis on', explanation: 'emphasis 固定搭配介词 on（place emphasis on）。', example: 'Schools should place greater emphasis on practical skills.' },
    { id: 'prep-interest-on', re: /\b(an\s+|strong\s+|growing\s+|little\s+)?interest\s+(?:on|about|for)\s+(?:the\s+|local\s+|modern\s+)?(history|science|art|music|politics|sports|reading|technology|architecture)\b/gi, suggest: m => m.replace(/\b(?:on|about|for)\b/i, 'in'), explanation: '名词 interest 表示“对……的兴趣”固定搭配介词 in。', example: 'Many young readers have a growing interest in local history.' },
    { id: 'prep-respect-to', re: /\b(deep\s+|mutual\s+|greater\s+)?respect\s+about\b/gi, suggest: m => m.replace(/\babout$/i, 'for'), explanation: 'respect 表示“对……的尊重”固定搭配介词 for。', example: 'Travel fosters mutual respect for diverse traditions.' },
    /* --- Fixed Prepositional Phrases (13) --- */
    { id: 'prep-in-contrast-with-wrong', re: /\bin\s+contrast\s+(?:of|for|on)\b/gi, suggest: () => 'in contrast to', explanation: '“与……形成对比”固定搭配为 in contrast to / with。', example: 'In contrast to rural areas, megacities face acute congestion.' },
    { id: 'prep-on-other-hand', re: /\bin\s+the\s+other\s+hand\b/gi, suggest: () => 'on the other hand', explanation: '“另一方面”固定搭配为 on the other hand，不用 in。', example: 'On the other hand, remote work can blur personal boundaries.' },
    { id: 'prep-in-addition-of', re: /\bin\s+addition\s+(?:of|with|for)\b/gi, suggest: () => 'in addition to', explanation: '“除……之外”固定搭配为 in addition to。', example: 'In addition to tuition, students must budget for housing.' },
    { id: 'prep-due-for', re: /\bdue\s+(?:for|of)\s+(?:the\s+|heavy\s+|rising\s+|rapid\s+|severe\s+)?(rain|traffic|costs?|growth|weather|delays?|shortages?)\b/gi, suggest: m => m.replace(/\b(?:for|of)\b/i, 'to'), explanation: '“由于”固定搭配为 due to，不用 due for/of。', example: 'The ferry was delayed due to heavy fog.' },
    { id: 'prep-regardless-to', re: /\bregardless\s+(?:to|about|for|with)\b/gi, suggest: () => 'regardless of', explanation: '“无论/不管”固定搭配为 regardless of。', example: 'Public libraries welcome readers regardless of age.' },
    { id: 'prep-instead-to', re: /\binstead\s+(?:to|for|with)\b/gi, suggest: () => 'instead of', explanation: '“代替/而不是”固定搭配为 instead of。', example: 'Many commuters cycle instead of driving.' },
    { id: 'prep-in-spite-to', re: /\bin\s+spite\s+(?:to|for|with)\b/gi, suggest: () => 'in spite of', explanation: '“尽管”固定搭配为 in spite of。', example: 'In spite of the tight budget, the park was completed on time.' },
    { id: 'prep-at-expense-to', re: /\bat\s+the\s+expense\s+(?:for|to|with)\b/gi, suggest: () => 'at the expense of', explanation: '“以……为代价”固定搭配为 at the expense of。', example: 'Growth should not come at the expense of public health.' },
    { id: 'prep-in-terms-for', re: /\bin\s+terms\s+(?:for|to|about|with)\b/gi, suggest: () => 'in terms of', explanation: '“就……而言”固定搭配为 in terms of。', example: 'In terms of reliability, rail outperforms domestic flights.' },
    { id: 'prep-with-regard-of', re: /\bwith\s+regard\s+(?:of|for|about)\b/gi, suggest: () => 'with regard to', explanation: '“关于”固定搭配为 with regard to。', example: 'With regard to funding, grants will be reviewed annually.' },
    { id: 'prep-in-response-of', re: /\bin\s+response\s+(?:of|for|about)\b/gi, suggest: () => 'in response to', explanation: '“作为对……的回应”固定搭配为 in response to。', example: 'The city added night buses in response to public demand.' },
    { id: 'prep-on-behalf-for', re: /\bon\s+behalf\s+(?:for|to)\b/gi, suggest: () => 'on behalf of', explanation: '“代表……”固定搭配为 on behalf of。', example: 'She spoke on behalf of the residents’ association.' },
    { id: 'prep-according-with', re: /\baccording\s+(?:with|for|of)\b/gi, suggest: () => 'according to', explanation: '“根据”固定搭配为 according to。', example: 'According to recent surveys, cycling rates have doubled.' },
    /* --- Redundant Preposition after Transitive Verbs (12) --- */
    { id: 'prep-discuss-about', re: /\b(discuss(?:es|ed|ing)?)\s+about\b/gi, suggest: (_, v) => v, explanation: 'discuss 是及物动词，直接接讨论对象，不要加 about。', example: 'The committee met to discuss the housing budget.' },
    { id: 'prep-emphasise-on', re: /\b(emphasi[sz](?:e|es|ed|ing))\s+on\b/gi, suggest: (_, v) => v, explanation: 'emphasise/emphasize 是及物动词，直接接宾语，不要加 on。', example: 'The course emphasises practical communication skills.' },
    { id: 'prep-marry-with', re: /\b(marr(?:y|ies|ied|ying))\s+with\s+(him|her|them|someone|a\s+[a-z]+|my\s+[a-z]+)\b/gi, suggest: (_, v, o) => `${v} ${o}`, explanation: 'marry 作及物动词表示“与某人结婚”时直接接宾语，不加 with（be married to 除外）。', example: 'She married a childhood friend last spring.' },
    { id: 'prep-contact-with-verb', re: /\b(to|will|can|should|please|must)\s+contact\s+with\b/gi, suggest: (_, aux) => `${aux} contact`, explanation: 'contact 作动词时是及物动词，直接接联系对象，不要加 with。', example: 'Please contact our support desk if you need assistance.' },
    { id: 'prep-enter-into-room', re: /\b(enter(?:s|ed|ing)?)\s+into\s+(?:the\s+|a\s+)?(room|building|hall|classroom|office|station|library|museum|house|shop)\b/gi, suggest: (_, v, p) => `${v} the ${p}`, explanation: 'enter 表示进入具体物理空间时直接接宾语，不要加 into。', example: 'Visitors must remove their coats before entering the hall.' },
    { id: 'prep-mention-about', re: /\b(mention(?:s|ed|ing)?)\s+about\b/gi, suggest: (_, v) => v, explanation: 'mention 是及物动词，直接接提及的内容，不要加 about。', example: 'The speaker briefly mentioned the budget constraints.' },
    { id: 'prep-stress-on-verb', re: /\b(to|will|should|must|can)\s+stress\s+on\b/gi, suggest: (_, aux) => `${aux} stress`, explanation: 'stress 作动词表示“强调”时是及物动词，直接接宾语，不加 on。', example: 'Teachers should stress the value of regular revision.' },
    { id: 'prep-approach-to-verb', re: /\b(to|will|can|should|as\s+we)\s+approach\s+to\b/gi, suggest: (_, aux) => `${aux} approach`, explanation: 'approach 作动词表示“接近/处理”时是及物动词，不加 to。', example: 'As we approach the deadline, clear priorities matter.' },
    { id: 'prep-request-for-verb', re: /\b(to|will|can|should|must)\s+request\s+for\b/gi, suggest: (_, aux) => `${aux} request`, explanation: 'request 作动词时是及物动词，直接接请求的内容，不加 for。', example: 'Applicants can request an extension online.' },
    { id: 'prep-reach-to', re: /\b(reach(?:es|ed|ing)?)\s+(?:to|at)\s+(?:the\s+|a\s+)?(station|airport|destination|summit|city|campus|goal|agreement|conclusion)\b/gi, suggest: (_, v, o) => `${v} ${o}`, explanation: 'reach 是及物动词，直接接目的地或目标，不要加 to/at。', example: 'The delegates reached an agreement late last night.' },
    { id: 'prep-comprise-of', re: /\b(compris(?:e|es|ed|ing))\s+of\b/gi, suggest: (_, v) => v, explanation: '主动语态 comprise 直接接组成部分，不加 of（be comprised of 除外）。', example: 'The district comprises twelve coastal towns.' },
    { id: 'prep-return-back', re: /\b(return(?:s|ed|ing)?)\s+back\b/gi, suggest: (_, v) => v, explanation: 'return 本身已含“返回”之意，不要冗余添加 back。', example: 'She returned to her hometown after graduation.' }
  ])

  /* ---------- 3. Core built-in rules ---------- */

  const POS_NOUN_ALT = POS_FAMILIES.map(f => f.noun).join('|')
  const POS_NOUN_TO_ADJ = POS_FAMILIES.reduce((acc, f) => {
    acc[f.noun] = f.adj
    return acc
  }, Object.create(null))
  const POS_NOUN_TO_EXAMPLE = POS_FAMILIES.reduce((acc, f) => {
    acc[f.noun] = f.example || null
    return acc
  }, Object.create(null))

  const CORE_RULES = [
    /* --- POS --- */
    {
      id: 'pos-be-noun-for-adj',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: new RegExp(`\\b(is|are|was|were|be|become|becomes|became|seem|seems|seemed|remain|remains)\\s+(?:very\\s+|quite\\s+|so\\s+)?(${POS_NOUN_ALT})\\b(?!\\s+(?:of|to|for|in|rate|rates|story|stories|factor|factors|issues?|problems?|measures?|risks?|checks?|standards?|policies|concerns?))`, 'gi'),
      suggest: (m, verb, noun) => m.replace(new RegExp(`\\b${noun}$`, 'i'), POS_NOUN_TO_ADJ[noun.toLowerCase()] || noun),
      explanation: (_, __, noun) => `系动词后作表语应用形容词 ${POS_NOUN_TO_ADJ[noun.toLowerCase()]}，而不是名词 ${noun.toLowerCase()}。`,
      example: (_, __, noun) => POS_NOUN_TO_EXAMPLE[noun.toLowerCase()] || `It is ${POS_NOUN_TO_ADJ[noun.toLowerCase()]}.`
    },
    {
      id: 'pos-very-noun',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: new RegExp(`\\bvery\\s+(${POS_NOUN_ALT})\\b`, 'gi'),
      suggest: (_, noun) => `very ${POS_NOUN_TO_ADJ[noun.toLowerCase()] || noun}`,
      explanation: (_, noun) => `副词 very 修饰形容词（very ${POS_NOUN_TO_ADJ[noun.toLowerCase()]}），不能直接修饰名词 ${noun.toLowerCase()}。`,
      example: (_, noun) => POS_NOUN_TO_EXAMPLE[noun.toLowerCase()] || `This factor is very ${POS_NOUN_TO_ADJ[noun.toLowerCase()]}.`
    },
    {
      id: 'pos-work-hardly',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(work(?:s|ed|ing)?|stud(?:y|ies|ied|ying)|tr(?:y|ies|ied|ying))\s+hardly\b/gi,
      suggest: (_, v) => `${v} hard`,
      explanation: () => 'hardly 意为“几乎不”，表示“努力工作/学习”应用副词 hard。',
      example: () => 'She worked hard for five years to qualify as an architect.'
    },
    {
      id: 'pos-economical-dev',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'translation', 'speaking'],
      re: /\beconomical\s+(development|growth|crisis|policy|policies|reform|system|activity|activities|recovery|progress|stability|benefits?)\b/gi,
      suggest: (_, n) => `economic ${n}`,
      explanation: () => 'economical 表示“省钱的/节俭的”，表示“经济的”应用形容词 economic。',
      example: () => 'Stable policies promote sustainable economic development.'
    },
    {
      id: 'pos-ed-ing-adj',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(am|is|are|was|were|feel|feels|felt|become|became)\s+(?:very\s+|really\s+|quite\s+)?(interesting|boring|exciting|satisfying|surprising|amazing|confusing|tiring|disappointing)\s+(in|about|with|at|by)\b/gi,
      suggest: (m, _v, adj) => {
        const map = {
          interesting: 'interested', boring: 'bored', exciting: 'excited', satisfying: 'satisfied',
          surprising: 'surprised', amazing: 'amazed', confusing: 'confused', tiring: 'tired', disappointing: 'disappointed'
        }
        return m.replace(new RegExp(`\\b${adj}\\b`, 'i'), map[adj.toLowerCase()] || adj)
      },
      explanation: () => '描述人的主观感受应用 -ed 形容词（如 interested/bored/satisfied），-ing 形容词用于描述事物特征。',
      example: () => 'Many students are interested in environmental science.'
    },
    {
      id: 'pos-effect-as-verb',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'translation', 'speaking'],
      re: /\b(will|would|can|could|may|might|should|must|to)\s+effect\s+(the|our|their|public|local|human|sleep|health|environment|economy|climate|society)\b/gi,
      suggest: (_, aux, next) => `${aux} affect ${next}`,
      explanation: () => '表示“影响”作动词时应用 affect，effect 常见为名词。',
      example: () => 'Air pollution can seriously affect public health.'
    },
    {
      id: 'pos-affect-as-noun',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'translation', 'speaking'],
      re: /\b(have|has|had)\s+(?:a|an)\s+(?:negative\s+|positive\s+|direct\s+|major\s+|significant\s+|lasting\s+)?affect\s+on\b/gi,
      suggest: m => m.replace(/\baffect\b/i, 'effect'),
      explanation: () => '作名词表示“影响/效果”时应用 effect（have an effect on），affect 为动词。',
      example: () => 'Regular exercise has a positive effect on mood.'
    },
    {
      id: 'pos-advice-as-verb',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(I|we|they|experts|doctors|teachers|to|should|would)\s+advice\b/gi,
      suggest: (_, prev) => `${prev} advise`,
      explanation: () => 'advice 是不可数名词，作动词“建议”时拼写为 advise。',
      example: () => 'Doctors advise adults to get seven to eight hours of sleep.'
    },
    {
      id: 'pos-advise-as-noun',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(good|useful|practical|helpful|medical|financial|some|my|his|her|their)\s+advise\b/gi,
      suggest: (_, prev) => `${prev} advice`,
      explanation: () => 'advise 是动词，作名词“建议”时拼写为不可数名词 advice。',
      example: () => 'My mentor gave me practical advice before the interview.'
    },
    {
      id: 'pos-high-adv',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bhigh\s+(educated|recommended|qualified|skilled|competitive|effective|motivated|likely|respected)\b/gi,
      suggest: (_, adj) => `highly ${adj}`,
      explanation: (_, adj) => `修饰形容词/分词 ${adj} 表示“高度地/非常”应使用副词 highly，而不是 high。`,
      example: (_, adj) => `The programme attracts highly ${adj} applicants.`
    },
    {
      id: 'pos-close-adv',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bclose\s+(related|connected|linked|associated|monitored|examined)\b/gi,
      suggest: (_, adj) => `closely ${adj}`,
      explanation: (_, adj) => `修饰分词 ${adj} 表示“紧密地/密切地”应使用副词 closely，而不是 close。`,
      example: (_, adj) => `Diet and heart health are closely ${adj}.`
    },
    {
      id: 'pos-mostly-people',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bmostly\s+(people|students|children|residents|workers|consumers|families|citizens)\b/gi,
      suggest: (_, n) => `most ${n}`,
      explanation: (_, n) => `修饰名词 ${n} 表示“大多数”应使用限定词 most，mostly 是副词（主要地）。`,
      example: (_, n) => `Most ${n} prefer reliable public transport.`
    },
    {
      id: 'pos-arrive-lately',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(arriv(?:e|es|ed|ing)|stay(?:s|ed|ing)?\s+up|sleep(?:s|ing)?|slept|came|come)\s+lately\b/gi,
      suggest: (_, v) => `${v} late`,
      explanation: () => 'lately 意为“最近”，表示“迟到/很晚”应使用副词 late。',
      example: () => 'The commuter train arrived late because of heavy snow.'
    },
    {
      id: 'pos-choose-choice',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(to|can|should|must|will)\s+choice\b/gi,
      suggest: (_, aux) => `${aux} choose`,
      explanation: () => 'choice 是名词，作动词“选择”时应使用 choose。',
      example: () => 'Students should choose subjects that match their strengths.'
    },
    {
      id: 'pos-respond-response',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(to|can|should|must|will)\s+response\b/gi,
      suggest: (_, aux) => `${aux} respond`,
      explanation: () => 'response 是名词，作动词“回应”时应使用 respond。',
      example: () => 'Local agencies must respond quickly to flood warnings.'
    },
    {
      id: 'pos-die-dead-death',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(is|was|are|were)\s+(?:already\s+)?(die|death)\b/gi,
      suggest: (_, be) => `${be} dead`,
      explanation: () => 'be 动词后作表语表示“已故/死亡状态”应使用形容词 dead，而不是动词 die 或名词 death。',
      example: () => 'Many coral colonies in the bay are already dead.'
    },
    {
      id: 'pos-loose-as-verb',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(will|would|can|could|may|might|should|to|not)\s+loose\s+(weight|money|jobs?|time|confidence|control|interest|focus)\b/gi,
      suggest: (_, aux, obj) => `${aux} lose ${obj}`,
      explanation: () => 'loose 是形容词“松的”，作动词“失去/减肥”应拼写为 lose。',
      example: () => 'Regular brisk walking helps people lose weight safely.'
    },
    {
      id: 'pos-breath-as-verb',
      type: 'pos',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(to|can|cannot|can't|could|hard\s+to)\s+breath\b/gi,
      suggest: (_, prev) => `${prev} breathe`,
      explanation: () => 'breath 是名词“呼吸”，作动词时拼写为 breathe。',
      example: () => 'Heavy smog makes it hard to breathe outdoors.'
    },

    /* --- ARTICLE --- */
    {
      id: 'art-an-consonant-sound',
      type: 'article',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\ban\s+(university|uniform|unique|useful|user|union|unit|usual|European|one-way|one-time)\b/gi,
      suggest: (m, word) => (m[0] === 'A' ? `A ${word}` : `a ${word}`),
      explanation: (_, word) => `${word} 以辅音音素 /j/ 或 /w/ 开头，不定冠词应用 a 而不是 an。`
    },
    {
      id: 'art-a-silent-h',
      type: 'article',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\ba\s+(hour|honest|honour|honor|honourable|honorable|heir)\b/gi,
      suggest: (m, word) => (m[0] === 'A' ? `An ${word}` : `an ${word}`),
      explanation: (_, word) => `${word} 的首字母 h 不发音，以元音音素开头，不定冠词应用 an。`
    },
    {
      id: 'art-a-vowel-sound',
      type: 'article',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\ba\s+(apple|orange|umbrella|idea|issue|exam|example|essay|effort|effect|impact|increase|opportunity|advantage|important|interesting|effective|efficient|academic|urban|environment|environmental|animal|adult|area|article|activity|accident|agreement|argument|economy|economic|energy|industry|institution|internet|office|option|organization|organisation)\b/gi,
      suggest: (m, word) => (m[0] === 'A' ? `An ${word}` : `an ${word}`),
      explanation: (_, word) => `${word} 以元音音素开头，前面应使用不定冠词 an。`
    },
    {
      id: 'art-the-society',
      type: 'article',
      severity: 'warning',
      scenes: ['writing', 'translation'],
      re: /\bthe\s+society\b(?!\s+(?:of|that|which|where|in\s+which))/gi,
      suggest: () => 'society',
      explanation: () => '泛指“整个社会”时 society 前通常不加定冠词 the。'
    },
    {
      id: 'art-play-the-sport',
      type: 'article',
      severity: 'error',
      scenes: ['speaking', 'writing', 'translation'],
      re: /\b(play(?:s|ed|ing)?)\s+the\s+(football|basketball|tennis|badminton|volleyball|soccer|chess|golf)\b/gi,
      suggest: (_, v, sport) => `${v} ${sport}`,
      explanation: () => '球类和棋类运动名词前不加定冠词 the（play football / play chess）。'
    },
    {
      id: 'art-by-the-transport',
      type: 'article',
      severity: 'error',
      scenes: ['speaking', 'writing', 'translation'],
      re: /\bby\s+the\s+(bus|car|train|subway|plane|bike|bicycle|underground|metro)\b/gi,
      suggest: (_, t) => `by ${t}`,
      explanation: () => 'by + 交通工具表示出行方式时，名词前不加冠词（如 by bus / by train）。'
    },

    /* --- NUMBER --- */
    {
      id: 'num-uncountable-plural',
      type: 'number',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: new RegExp(`\\b(${Object.keys(UNCOUNTABLE_PLURALS).join('|')})\\b`, 'gi'),
      suggest: m => UNCOUNTABLE_PLURALS[m.toLowerCase()] || m,
      explanation: m => `${UNCOUNTABLE_PLURALS[m.toLowerCase()]} 是不可数名词，不能加 -s 构成复数。`
    },
    {
      id: 'num-a-uncountable',
      type: 'number',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(?:a|an)\s+(information|advice|equipment|furniture|homework|luggage|baggage|news|progress)\b/gi,
      suggest: (_, n) => `some ${n.toLowerCase()} (or a piece of ${n.toLowerCase()})`,
      explanation: (_, n) => `${n.toLowerCase()} 是不可数名词，前面不能直接加不定冠词 a/an。`
    },
    {
      id: 'num-many-uncountable',
      type: 'number',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(many|several|a\s+few|few)\s+(information|advice|equipment|furniture|homework|money|water|research|news|traffic|pollution|evidence|knowledge)\b/gi,
      suggest: (_, _q, n) => `a great deal of ${n.toLowerCase()} / much ${n.toLowerCase()}`,
      explanation: (_, _q, n) => `${n.toLowerCase()} 是不可数名词，不能用 many/several/few 修饰，应改用 much 或 a great deal of。`
    },
    {
      id: 'num-much-countable',
      type: 'number',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bmuch\s+(people|students|children|reasons|problems|issues|cars|books|friends|jobs|cities|countries|ways|things|opportunities)\b/gi,
      suggest: (_, n) => `many ${n}`,
      explanation: (_, n) => `${n} 是可数名词复数，应搭配 many 而不是 much。`
    },
    {
      id: 'num-one-of-the-singular',
      type: 'number',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: new RegExp(`\\bone\\s+of\\s+the\\s+(?:(?:most\\s+[a-z]+|best|biggest|largest|main|major|key|primary)\\s+)?(${Object.keys(SINGULAR_TO_PLURAL).join('|')})\\b`, 'gi'),
      suggest: (m, noun) => m.replace(new RegExp(`\\b${noun}$`, 'i'), SINGULAR_TO_PLURAL[noun.toLowerCase()] || `${noun}s`),
      explanation: (_, noun) => `one of the 后接可数名词复数，应改为 ${SINGULAR_TO_PLURAL[noun.toLowerCase()]}。`
    },
    {
      id: 'num-people-is',
      type: 'number',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(people|children|police)\s+(is|was)\b/gi,
      suggest: (_, subj, v) => `${subj} ${v.toLowerCase() === 'is' ? 'are' : 'were'}`,
      explanation: (_, subj) => `${subj} 为复数概念，谓语动词应使用复数形式 are/were。`
    },
    {
      id: 'num-news-are',
      type: 'number',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bnews\s+(are|were)\b/gi,
      suggest: (_, v) => `news ${v.toLowerCase() === 'are' ? 'is' : 'was'}`,
      explanation: () => 'news 是不可数名词，谓语动词必须用单数 is/was。'
    },

    /* --- TENSE --- */
    {
      id: 'tense-did-past',
      type: 'tense',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: new RegExp(`\\bdid(n't|\\s+not)?\\s+(${Object.keys(IRREGULAR_PAST_TO_BASE).join('|')})\\b`, 'gi'),
      suggest: (_, neg, v) => `did${neg || ''} ${IRREGULAR_PAST_TO_BASE[v.toLowerCase()] || v}`,
      explanation: (_, _neg, v) => `助动词 did 已体现过去时，后面的动词须还原为原形 ${IRREGULAR_PAST_TO_BASE[v.toLowerCase()]}。`
    },
    {
      id: 'tense-does-inflected',
      type: 'tense',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bdoes(n't|\s+not)?\s+(goes|has|makes|takes|knows|wants|needs|works|likes|went|had)\b/gi,
      suggest: (_, neg, v) => {
        const map = { goes: 'go', has: 'have', makes: 'make', takes: 'take', knows: 'know', wants: 'want', needs: 'need', works: 'work', likes: 'like', went: 'go', had: 'have' }
        return `does${neg || ''} ${map[v.toLowerCase()] || v}`
      },
      explanation: () => '助动词 does/doesn\'t 后必须接动词原形。'
    },
    {
      id: 'tense-modal-to',
      type: 'tense',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(can|could|should|must|will|would|may|might)\s+to\s+([a-z]+)\b/gi,
      suggest: (_, mod, v) => `${mod} ${v}`,
      explanation: () => '情态动词（can/should/must/will 等）后直接接动词原形，不加 to。'
    },
    {
      id: 'tense-have-past-not-pp',
      type: 'tense',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: new RegExp(`\\b(have|has|had)\\s+(?:already\\s+|never\\s+|just\\s+)?(${Object.keys(PAST_NOT_PP_TO_PP).join('|')})\\b`, 'gi'),
      suggest: (m, _aux, v) => m.replace(new RegExp(`\\b${v}$`, 'i'), PAST_NOT_PP_TO_PP[v.toLowerCase()] || v),
      explanation: (_, _aux, v) => `完成时 have/has/had 后须接过去分词 ${PAST_NOT_PP_TO_PP[v.toLowerCase()]}，而非一般过去式 ${v}。`
    },
    {
      id: 'tense-yesterday-present',
      type: 'tense',
      severity: 'error',
      scenes: ['speaking', 'translation', 'writing'],
      re: /\b(Yesterday|Last\s+(?:week|month|year|night|summer)),?\s+(I|we|they|he|she)\s+(go|goes|see|sees|buy|buys|eat|eats|come|comes|take|takes|make|makes|visit|visits)\b/g,
      suggest: (_, time, subj, v) => {
        const past = { go: 'went', goes: 'went', see: 'saw', sees: 'saw', buy: 'bought', buys: 'bought', eat: 'ate', eats: 'ate', come: 'came', comes: 'came', take: 'took', takes: 'took', make: 'made', makes: 'made', visit: 'visited', visits: 'visited' }
        return `${time}, ${subj} ${past[v.toLowerCase()] || v}`
      },
      explanation: () => '句中出现明确过去时间状语（yesterday / last ...），谓语动词应使用一般过去时。'
    },

    /* --- SYNTAX --- */
    {
      id: 'syn-3sg-dont',
      type: 'syntax',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(he|she|it)\s+don't\b/gi,
      suggest: (_, subj) => `${subj} doesn't`,
      explanation: () => '第三人称单数主语（he/she/it）在一般现在时否定句中须用 doesn\'t。'
    },
    {
      id: 'syn-plural-has',
      type: 'syntax',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(I|we|you|they)\s+has\b/gi,
      suggest: (_, subj) => `${subj} have`,
      explanation: () => '主语 I/we/you/they 应搭配 have，不能用第三人称单数 has。'
    },
    {
      id: 'syn-3sg-have-been',
      type: 'syntax',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(he|she|it)\s+have\s+been\b/gi,
      suggest: (_, subj) => `${subj} has been`,
      explanation: () => '第三人称单数主语（he/she/it）在现在完成时中须用 has been。'
    },
    {
      id: 'syn-there-is-plural',
      type: 'syntax',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bthere\s+(is|was)\s+(many|several|numerous|various|multiple|two|three|four|five|six|seven|eight|nine|ten|different|a\s+number\s+of)\b/gi,
      suggest: (_, v, q) => `there ${v.toLowerCase() === 'is' ? 'are' : 'were'} ${q}`,
      explanation: () => 'there be 句型遵循就近一致原则，后面接复数名词或复数量词时须用 there are/were。'
    },
    {
      id: 'syn-double-comparative',
      type: 'syntax',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(?:more\s+(better|easier|cheaper|faster|bigger|larger|higher|lower|worse|stronger|harder|longer)|most\s+(best|worst|biggest|largest|highest|lowest))\b/gi,
      suggest: (_, c1, c2) => c1 || c2,
      explanation: () => '避免双重比较级或最高级（如 more better 应直接用 better）。'
    },
    {
      id: 'syn-lead-to-verb',
      type: 'syntax',
      severity: 'error',
      scenes: ['writing', 'translation'],
      re: /\b(lead(?:s|ing)?|led)\s+to\s+(increase|decrease|improve|reduce|make|become|cause|rise|grow)\b/gi,
      suggest: (_, v, next) => `${v} to an increase/a ${next} (or ${v} to ${next.replace(/e$/, '')}ing)`,
      explanation: () => 'lead to 中的 to 是介词，后面须接名词或动名词，不能直接接动词原形。'
    },

    /* --- REGISTER (writing / all only for academic formality) --- */
    {
      id: 'reg-contraction',
      type: 'register',
      severity: 'style',
      scenes: ['writing'],
      re: /\b(don't|can't|won't|isn't|aren't|doesn't|didn't|shouldn't|wouldn't|couldn't|haven't|hasn't|it's|that's|there's|they're|we're|I'm|you're|wasn't|weren't)\b/gi,
      suggest: m => CONTRACTION_EXPANSIONS[m.toLowerCase()] || m,
      explanation: m => `学术写作中应避免缩略形式 ${m}，建议展开为正式写法 ${CONTRACTION_EXPANSIONS[m.toLowerCase()]}。`
    },
    {
      id: 'reg-slang-informal',
      type: 'register',
      severity: 'style',
      scenes: ['writing'],
      re: /\b(gonna|wanna|kinda|sorta|stuff|guys|kids)\b/gi,
      suggest: m => ({
        gonna: 'going to', wanna: 'want to', kinda: 'somewhat', sorta: 'somewhat',
        stuff: 'items / matters', guys: 'individuals / people', kids: 'children'
      })[m.toLowerCase()] || m,
      explanation: m => `${m} 属于口语化用词，雅思学术写作中建议替换为更正式的词汇。`
    },
    {
      id: 'reg-a-lot-of',
      type: 'register',
      severity: 'style',
      scenes: ['writing'],
      re: /\b(?:a\s+lot\s+of|lots\s+of)\b/gi,
      suggest: () => 'a large number of / a great deal of / numerous',
      explanation: () => 'a lot of / lots of 偏口语，学术写作中建议改用 numerous / a large number of / a great deal of。'
    },
    {
      id: 'reg-etc',
      type: 'register',
      severity: 'style',
      scenes: ['writing'],
      re: /\b(?:etc\.?|and\s+so\s+on)\b/gi,
      suggest: () => 'such as ... (list specific examples)',
      explanation: () => '学术写作中应避免使用 etc. 或 and so on 省略列举，宜用 such as 给出具体例子。'
    },
    {
      id: 'reg-exclamation',
      type: 'register',
      severity: 'style',
      scenes: ['writing'],
      re: /!/g,
      suggest: () => '.',
      explanation: () => '学术写作保持客观克制，一般不使用感叹号，应改为句号。'
    }
  ]

  // Minimal fallback Chinglish/Collocation patterns used ONLY if chinglish-bank.js is not loaded.
  const FALLBACK_CHINGLISH_RULES = [
    {
      id: 'fb-although-but',
      type: 'chinglish',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(?:although|though)\b[^.!?\n]{1,120},\s*but\b/gi,
      suggest: () => 'although ..., ... (omit but)',
      explanation: () => '英语中 although 和 but 不能同时连用，保留其中一个即可。'
    },
    {
      id: 'fb-because-so',
      type: 'chinglish',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\bbecause\b[^.!?\n]{1,120},\s*so\b/gi,
      suggest: () => 'because ..., ... (omit so)',
      explanation: () => '英语中 because 和 so 不能同时连用，保留其中一个即可。'
    },
    {
      id: 'fb-do-mistakes',
      type: 'collocation',
      severity: 'error',
      scenes: ['writing', 'speaking', 'translation'],
      re: /\b(?:do|does|did|doing|done)\s+(?:a\s+)?mistakes?\b/gi,
      suggest: () => 'make mistakes',
      explanation: () => '“犯错”固定搭配是 make mistakes，不用 do。'
    }
  ]

  /* ---------- 4. Pure helper utilities ---------- */

  function normalizeScene(scene) {
    if (scene === 'writing' || scene === 'speaking' || scene === 'translation') return scene
    return 'all'
  }

  function sceneMatches(ruleScenes, scene) {
    if (scene === 'all') return true
    if (!Array.isArray(ruleScenes) || !ruleScenes.length) return true
    return ruleScenes.includes(scene)
  }

  function makeFinding({ id, type, severity, start, end, input, suggestion, explanation, example, source }) {
    const cat = CATEGORY_MAP[type] || CATEGORY_MAP.chinglish
    const match = input.slice(start, end)
    const sug = String(suggestion || '').trim()
    const exp = String(explanation || '').trim()
    return {
      id,
      type: cat.key,
      category: cat.key,
      categoryZh: cat.zh,
      severity: severity || 'error',
      start,
      end,
      match,
      text: match,
      suggestion: sug,
      correction: sug,
      fix: sug,
      explanation: exp,
      message: exp,
      example: example || null,
      source: source || 'rule'
    }
  }

  function runRegexRule(input, rule, source) {
    const results = []
    const re = new RegExp(rule.re.source, rule.re.flags.includes('g') ? rule.re.flags : `${rule.re.flags}g`)
    let m
    while ((m = re.exec(input)) !== null) {
      if (m[0].length === 0) {
        re.lastIndex += 1
        continue
      }
      const start = m.index
      const end = start + m[0].length
      const suggestion = typeof rule.suggest === 'function' ? rule.suggest(...m) : String(rule.suggest || '')
      const explanation = typeof rule.explanation === 'function' ? rule.explanation(...m) : String(rule.explanation || '')
      const example = typeof rule.example === 'function' ? rule.example(...m) : (rule.example || null)
      results.push(makeFinding({
        id: rule.id,
        type: rule.type,
        severity: rule.severity,
        start,
        end,
        input,
        suggestion,
        explanation,
        example,
        source
      }))
    }
    return results
  }

  function resolveBankEntries(options) {
    if (options && Object.prototype.hasOwnProperty.call(options, 'chinglishBank')) {
      const custom = options.chinglishBank
      if (!custom) return []
      if (Array.isArray(custom)) return custom
      if (Array.isArray(custom.entries)) return custom.entries
      return []
    }
    const bank = typeof getDefaultBank === 'function' ? getDefaultBank() : null
    if (!bank) return []
    if (Array.isArray(bank)) return bank
    if (Array.isArray(bank.entries)) return bank.entries
    return []
  }

  function runChinglishBank(input, scene, entries) {
    const results = []
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i]
      if (!entry || !entry.pattern) continue
      if (!sceneMatches(entry.scenes, scene)) continue
      let re
      try {
        re = entry.pattern instanceof RegExp
          ? new RegExp(entry.pattern.source, entry.pattern.flags.includes('g') ? entry.pattern.flags : `${entry.pattern.flags}g`)
          : new RegExp(String(entry.pattern), 'gi')
      } catch (_) {
        continue
      }
      let m
      while ((m = re.exec(input)) !== null) {
        if (m[0].length === 0) {
          re.lastIndex += 1
          continue
        }
        const start = m.index
        const end = start + m[0].length
        const suggestion = Array.isArray(entry.idiomatic) && entry.idiomatic.length
          ? entry.idiomatic.join(' / ')
          : String(entry.idiomatic || '')
        const exampleStr = entry.example && entry.example.wrong && entry.example.right
          ? `${entry.example.wrong} => ${entry.example.right}`
          : null
        results.push(makeFinding({
          id: entry.id || `ch-${i + 1}`,
          type: CATEGORY_MAP[entry.category] ? entry.category : 'chinglish',
          severity: entry.category === 'register' ? 'style' : 'error',
          start,
          end,
          input,
          suggestion,
          explanation: entry.explanation || '此处存在中式英语表达，建议替换为更地道的英文说法。',
          example: exampleStr,
          source: 'chinglish-bank'
        }))
      }
    }
    return results
  }

  function runSpellingCheck(input) {
    const results = []
    const wordRe = /\b[A-Za-z]+\b/g
    let m
    while ((m = wordRe.exec(input)) !== null) {
      const raw = m[0]
      const lower = raw.toLowerCase()
      const fixed = SPELLING_DICT[lower]
      if (!fixed) continue
      const suggestion = raw[0] === raw[0].toUpperCase() && raw[0] !== raw[0].toLowerCase()
        ? fixed[0].toUpperCase() + fixed.slice(1)
        : fixed
      results.push(makeFinding({
        id: `spell-${lower}`,
        type: 'spelling',
        severity: 'error',
        start: m.index,
        end: m.index + raw.length,
        input,
        suggestion,
        explanation: `拼写错误：“${raw}”应拼写为 “${suggestion}”。`,
        example: null,
        source: 'spelling-dict'
      }))
    }
    return results
  }

  function deduplicateFindings(candidates) {
    // Deterministic sort: start asc, longer span first, chinglish-bank before built-in on exact tie, then category order, then id.
    const sourceRank = { 'chinglish-bank': 0, rule: 1, 'spelling-dict': 2 }
    const sorted = candidates.slice().sort((a, b) => {
      if (a.start !== b.start) return a.start - b.start
      if (b.end !== a.end) return b.end - a.end
      const sa = sourceRank[a.source] ?? 9
      const sb = sourceRank[b.source] ?? 9
      if (sa !== sb) return sa - sb
      const oa = CATEGORY_MAP[a.type] ? CATEGORY_MAP[a.type].order : 99
      const ob = CATEGORY_MAP[b.type] ? CATEGORY_MAP[b.type].order : 99
      if (oa !== ob) return oa - ob
      return String(a.id).localeCompare(String(b.id))
    })

    const kept = []
    for (const item of sorted) {
      const overlaps = kept.some(prev => {
        // Allow nested/contained findings only when they have a different error type and do not cover identical spans.
        if (prev.start === item.start && prev.end === item.end) return true
        const isOverlapping = item.start < prev.end && item.end > prev.start
        if (!isOverlapping) return false
        if (prev.type === item.type) return true
        // If one span is strictly contained inside a clause-level span (e.g., although ... but), allow inner distinct error.
        const strictlyInside = item.start >= prev.start && item.end <= prev.end && (item.end - item.start) < (prev.end - prev.start) * 0.6
        if (strictlyInside) return false
        return true
      })
      if (!overlaps) kept.push(item)
    }

    kept.sort((a, b) => (a.start - b.start) || (a.end - b.end) || String(a.id).localeCompare(String(b.id)))
    return kept
  }

  /* ---------- 5. Summary & statistics (pure) ---------- */

  function summarizeFindings(findings) {
    const list = Array.isArray(findings) ? findings : []
    const countsByType = {}
    for (const key of CATEGORY_KEYS) {
      countsByType[key] = 0
    }
    for (const f of list) {
      const k = f && CATEGORY_MAP[f.type] ? f.type : null
      if (k) countsByType[k] += 1
    }

    const ranked = CATEGORY_KEYS
      .filter(k => countsByType[k] > 0)
      .map(k => ({
        type: k,
        categoryZh: CATEGORY_MAP[k].zh,
        count: countsByType[k]
      }))
      .sort((a, b) => (b.count - a.count) || (CATEGORY_MAP[a.type].order - CATEGORY_MAP[b.type].order))

    const topErrorType = ranked.length ? ranked[0] : null
    const top3ErrorTypes = ranked.slice(0, 3)

    return {
      total: list.length,
      countsByType,
      summary: countsByType,
      topErrorType,
      mostFrequentType: topErrorType,
      top3ErrorTypes
    }
  }

  /* ---------- 6. Main pure check API ---------- */

  function check(text, options) {
    const input = typeof text === 'string' ? text : String(text == null ? '' : text)
    const opts = options && typeof options === 'object' ? options : {}
    const scene = normalizeScene(opts.scene)
    const candidates = []

    // 1. Chinglish bank (or fallback if bank is unloaded)
    const bankEntries = resolveBankEntries(opts)
    if (bankEntries.length > 0) {
      candidates.push(...runChinglishBank(input, scene, bankEntries))
    } else {
      for (const rule of FALLBACK_CHINGLISH_RULES) {
        if (sceneMatches(rule.scenes, scene)) {
          candidates.push(...runRegexRule(input, rule, 'rule'))
        }
      }
    }

    // 2. Built-in preposition collocations
    for (const p of PREP_COLLOCATIONS) {
      candidates.push(...runRegexRule(input, {
        id: p.id,
        type: 'preposition',
        severity: 'error',
        re: p.re,
        suggest: p.suggest,
        explanation: () => p.explanation,
        example: p.example || null
      }, 'rule'))
    }

    // 3. Core 10-category rules
    for (const rule of CORE_RULES) {
      if (!sceneMatches(rule.scenes, scene)) continue
      candidates.push(...runRegexRule(input, rule, 'rule'))
    }

    // 4. Spelling dictionary
    candidates.push(...runSpellingCheck(input))

    const findings = deduplicateFindings(candidates)
    const agg = summarizeFindings(findings)

    return {
      input,
      scene,
      total: agg.total,
      findings,
      countsByType: agg.countsByType,
      summary: agg.summary,
      topErrorType: agg.topErrorType,
      mostFrequentType: agg.mostFrequentType,
      top3ErrorTypes: agg.top3ErrorTypes
    }
  }

  function checkBatch(items, options) {
    const list = Array.isArray(items) ? items : []
    const results = []
    const allFindings = []
    for (const item of list) {
      if (typeof item === 'string') {
        const r = check(item, options)
        results.push(r)
        allFindings.push(...r.findings)
      } else if (item && typeof item === 'object') {
        const r = check(item.text || item.input || '', { ...(options || {}), scene: item.scene || item.sourceType || (options && options.scene) })
        results.push(r)
        allFindings.push(...r.findings)
      }
    }
    return {
      results,
      ...summarizeFindings(allFindings)
    }
  }

  function getStats(options) {
    const bankEntries = resolveBankEntries(options)
    return {
      categoryCount: CATEGORIES.length,
      posFamilyCount: POS_FAMILIES.length,
      prepCollocationCount: PREP_COLLOCATIONS.length,
      spellingEntryCount: Object.keys(SPELLING_DICT).length,
      coreRuleCount: CORE_RULES.length,
      chinglishBankCount: bankEntries.length,
      totalRuleCount: CORE_RULES.length + PREP_COLLOCATIONS.length + Object.keys(SPELLING_DICT).length + bankEntries.length
    }
  }

  const stats = getStats()

  return Object.freeze({
    version: '2.0.0',
    CATEGORIES,
    CATEGORY_KEYS,
    CATEGORY_MAP,
    check,
    checkBatch,
    summarizeFindings,
    getStats,
    stats
  })
})
