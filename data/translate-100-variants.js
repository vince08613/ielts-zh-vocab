/* Structured focus points, acceptable variants, and common pitfalls for the 100 IELTS translation sentences.
   UMD + Node compatible. Aligned 1-to-1 with window.SKILLS_DATA.sentences (data/skills.js)
   and the unified 10-category error standard in js/lang-check.js. */
(function (root, factory) {
  const data = factory()
  if (typeof module === 'object' && module.exports) {
    module.exports = data
  } else {
    root.TRANSLATE_100_VARIANTS = data
    root.VocabApp = root.VocabApp || {}
    root.VocabApp.translate100Variants = data
  }
})(typeof self !== 'undefined' ? self : this, () => {
  'use strict'

  const items = [
    {
      id: 1,
      section: '简单的主谓宾结构',
      zh: '经常做运动会提高人的自信',
      reference: "Regular exercise can increase one's self-confidence",
      focusPoints: [
        { type: 'collocation', note: '“经常做运动”用 regular exercise / exercising regularly，“提高自信”用 boost/build/increase confidence' },
        { type: 'number', note: 'exercise 泛指体育锻炼、confidence 泛指自信时均为不可数名词' }
      ],
      acceptableVariants: [
        "Regular exercise can boost one's self-confidence.",
        "Exercising regularly helps build people's confidence.",
        "Frequent physical exercise can strengthen a person's self-esteem."
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Often do exercise can improve people confidence.', explanation: '中文“经常做运动”直译为动词短语作主语，且漏掉所有格；应用名词短语或动名词作主语。' },
        { type: 'number', wrong: 'Regular exercises can increase self-confidences.', explanation: 'exercise 泛指锻炼、confidence 泛指自信均不可数，不加 -s。' }
      ]
    },
    {
      id: 2,
      section: '简单的主谓宾结构',
      zh: '教学质量对学生成绩有很大的影响',
      reference: "The quality of teaching can make a huge difference to students' academic performance",
      focusPoints: [
        { type: 'article', note: 'make a (huge) difference / have a major impact 中可数名词前须加不定冠词 a/an' },
        { type: 'preposition', note: 'make a difference to / have an impact on 介词搭配区分' }
      ],
      acceptableVariants: [
        "Teaching quality has a significant impact on students' academic performance.",
        "Academic achievement depends heavily on the quality of teaching.",
        "The quality of instruction greatly influences students' grades."
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'The quality of teaching can make huge difference to students.', explanation: 'make a difference 是固定搭配，不可漏掉不定冠词 a。' },
        { type: 'pos', wrong: 'Teaching quality has a big affect on students.', explanation: 'affect 为动词，作名词“影响”应使用 effect 或 impact。' }
      ]
    },
    {
      id: 3,
      section: '简单的主谓宾结构',
      zh: '家长和老师应该努力去减少小孩子看电视的时间',
      reference: 'Parents and teachers should make an effort to limit children’s screen time',
      focusPoints: [
        { type: 'collocation', note: '“努力去做”用 make an effort to do / strive to do，“看电视的时间”可地道表达为 screen time / time spent watching TV' },
        { type: 'syntax', note: '情态动词 should 后接动词原形，make an effort 后接不定式 to do' }
      ],
      acceptableVariants: [
        "Parents and teachers should make efforts to reduce children's screen time.",
        'Parents and teachers ought to strive to cut down the time children spend watching television.',
        'Both parents and teachers should try to limit how much television children watch.'
      ],
      commonPitfalls: [
        { type: 'tense', wrong: 'Parents and teachers should to reduce children watching TV time.', explanation: '情态动词 should 后直接接动词原形，不加 to。' },
        { type: 'chinglish', wrong: 'reduce children watch TV time', explanation: '“看电视的时间”不能名词动词硬拼，应用 children\'s screen time 或 the time children spend watching TV。' }
      ]
    },
    {
      id: 4,
      section: '简单的主谓宾结构',
      zh: '经济的下滑（economic slowdown）导致失业率的上升',
      reference: 'The economic slowdown has led to a climbing unemployment rate.',
      focusPoints: [
        { type: 'syntax', note: 'lead to 中的 to 是介词，后面须接名词短语或动名词，不能直接接动词原形' },
        { type: 'pos', note: '“经济的”用 economic，不误用表示“省钱的” economical' }
      ],
      acceptableVariants: [
        'The economic slowdown has led to an increase in the unemployment rate.',
        'An economic downturn has resulted in rising unemployment.',
        'The economic slowdown has caused the unemployment rate to rise.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'The economic slowdown led to increase the unemployment rate.', explanation: 'lead to 后须接名词短语（an increase in...），不能直接接动词原形 increase。' },
        { type: 'pos', wrong: 'The economical slowdown caused unemployment to rise.', explanation: '“经济下滑”应使用 economic，而非表示节俭的 economical。' }
      ]
    },
    {
      id: 5,
      section: '简单的主谓宾结构',
      zh: '经济的发展需要年轻的劳动者',
      reference: "A country's economic development relies on a supply of young workers",
      focusPoints: [
        { type: 'preposition', note: 'rely/depend 固定搭配介词 on' },
        { type: 'pos', note: '区分 economic（经济的）与 economical（节俭的）；区分 labour（劳动力）与 labourers/workers（劳动者）' }
      ],
      acceptableVariants: [
        'Economic development requires young workers.',
        'Economic growth depends on a steady supply of young labourers.',
        'Developing the economy requires a young workforce.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Economical development needs young labours.', explanation: '“经济发展”用 economic development；指具体劳动者用 workers / labourers，而非 labours。' },
        { type: 'preposition', wrong: 'Economic development relies in young workers.', explanation: 'rely 固定搭配介词 on，不用 in。' }
      ]
    },
    {
      id: 6,
      section: '简单的主谓宾结构',
      zh: '工作量大的人没有时间去休息',
      reference: 'People with a heavy workload do not have adequate time to rest',
      focusPoints: [
        { type: 'collocation', note: '“工作量大”地道搭配为 a heavy workload / heavy workloads，“足够时间”用 adequate/enough time' },
        { type: 'syntax', note: '介词短语 with a heavy workload 作后置定语修饰 people，主语为复数故谓语用 do not have' }
      ],
      acceptableVariants: [
        'People with heavy workloads rarely have enough time to rest.',
        'Individuals facing a heavy workload lack sufficient time to relax.',
        'Those who have heavy workloads do not have time to take a break.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Heavy workload people have no time to rest.', explanation: '英文不用长定语前置修饰 people，应使用 with a heavy workload 作后置定语。' },
        { type: 'number', wrong: 'People with a heavy workload does not have time to rest.', explanation: '主语核心词是复数 people，助动词应用 do not 而非 does not。' }
      ]
    },
    {
      id: 7,
      section: '简单的主谓宾结构',
      zh: '在中国很多学生都要上晚自习',
      reference: 'A large number of students in China have to do self-study at night',
      focusPoints: [
        { type: 'collocation', note: '“上晚自习”可用 do self-study at night / attend evening self-study sessions' },
        { type: 'register', note: '书面语中用 a large number of / many 替代口语化的 a lot of' }
      ],
      acceptableVariants: [
        'Many students in China have to attend evening self-study sessions.',
        'Numerous Chinese students are required to study at school in the evening.',
        'A large number of Chinese students must do evening self-study.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'In China many students have to go to night self-study.', explanation: '“上晚自习”不宜直译为 go to night self-study，应用 attend evening self-study sessions 或 do self-study at night。' },
        { type: 'syntax', wrong: 'A large number of students in China has to study at night.', explanation: 'a large number of + 复数名词作主语时，谓语动词用复数 have to。' }
      ]
    },
    {
      id: 8,
      section: '简单的主谓宾结构',
      zh: '文化遗产（heritage sites）因为城市发展而受到威胁',
      reference: 'The development of cities has posed a threat to heritage sites',
      focusPoints: [
        { type: 'collocation', note: '“对……构成威胁”固定搭配为 pose a threat to；也可用被动语态 be threatened by' },
        { type: 'article', note: 'pose a threat to 中 threat 为可数名词，不可省略不定冠词 a' }
      ],
      acceptableVariants: [
        'Cultural heritage sites are threatened by urban development.',
        'Urban expansion poses a serious threat to cultural heritage sites.',
        'Heritage sites are endangered because of rapid city development.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'Urban development has posed threat to heritage sites.', explanation: 'pose a threat to 是固定搭配，不能省去冠词 a。' },
        { type: 'preposition', wrong: 'Urban development poses a threat for heritage sites.', explanation: 'threat 后接对象固定搭配介词 to，不用 for。' }
      ]
    },
    {
      id: 9,
      section: '简单的主谓宾结构',
      zh: '我们不能忽视面对面的交流',
      reference: 'We should not ignore face-to-face communication',
      focusPoints: [
        { type: 'number', note: 'communication 泛指“交流/沟通”时为不可数名词，不加 -s' },
        { type: 'collocation', note: '“面对面交流”复合形容词 face-to-face 加连字符修饰 communication/interaction' }
      ],
      acceptableVariants: [
        'We cannot ignore face-to-face communication.',
        'We must not overlook face-to-face interaction.',
        'Face-to-face communication should not be neglected.'
      ],
      commonPitfalls: [
        { type: 'number', wrong: 'We cannot ignore face-to-face communications.', explanation: 'communication 表示人际沟通交流时不可数，不加复数 -s。' },
        { type: 'preposition', wrong: 'We cannot neglect about face-to-face communication.', explanation: 'ignore / neglect / overlook 均为及物动词，直接接宾语，不加介词。' }
      ]
    },
    {
      id: 10,
      section: '简单的主谓宾结构',
      zh: '有些公共服务很难做到收支平衡',
      reference: 'Some public services have problems in breaking even',
      focusPoints: [
        { type: 'collocation', note: '“收支平衡”地道表达为 break even；“很难做到”可用 find it hard/difficult to do 或 struggle to do' },
        { type: 'syntax', note: 'have difficulty/problems (in) doing sth 搭配动名词，find it difficult to do 搭配不定式' }
      ],
      acceptableVariants: [
        'Some public services find it hard to break even.',
        'Certain public services struggle to break even.',
        'It is difficult for some public services to balance their budgets.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Some public services are very difficult to break even.', explanation: '中文“某物很难做……”易误译为 sth is difficult to do；地道表达为 find it difficult to do 或 struggle to do。' },
        { type: 'syntax', wrong: 'Some public services have difficulty to break even.', explanation: 'have difficulty / problems 后接 (in) doing sth，不用不定式 to do。' }
      ]
    },
    {
      id: 11,
      section: '简单的主谓宾结构',
      zh: '我们需要考虑社会和经济环境',
      reference: 'We have to consider the social and economic context',
      focusPoints: [
        { type: 'collocation', note: '“社会和经济环境”可用 the social and economic context / environment / conditions' },
        { type: 'pos', note: '区分 society（名词）与 social（形容词），以及 economic（经济的）与 economical（省钱的）' }
      ],
      acceptableVariants: [
        'We need to consider the social and economic environment.',
        'We must take the social and economic context into account.',
        'It is necessary to consider both social and economic conditions.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'We need to consider the society and economical environment.', explanation: '修饰名词环境需用形容词 social and economic，不可混用名词 society 或词义不同的 economical。' },
        { type: 'preposition', wrong: 'We need to consider about the social and economic context.', explanation: 'consider 作“考虑”讲是及物动词，直接接宾语，不加 about。' }
      ]
    },
    {
      id: 12,
      section: '简单的主谓宾结构',
      zh: '集约化种植（intensive farming）对生物多样性造成了威胁',
      reference: 'Intensive farming can pose a threat to biodiversity',
      focusPoints: [
        { type: 'spelling', note: 'biodiversity 为单个合成词，不加连字符写成 bio-diversity' },
        { type: 'collocation', note: 'pose a threat to / threaten / endanger 表达“造成威胁”' }
      ],
      acceptableVariants: [
        'Intensive cultivation poses a threat to biodiversity.',
        'Intensive farming threatens biodiversity.',
        'Intensive agriculture can endanger biological diversity.'
      ],
      commonPitfalls: [
        { type: 'spelling', wrong: 'Intensive farming poses a threat to bio-diversity.', explanation: 'biodiversity 是固定拼写单词，不加连字符。' },
        { type: 'article', wrong: 'Intensive farming poses threat to biodiversity.', explanation: 'pose a threat to 不可遗漏不定冠词 a。' }
      ]
    },
    {
      id: 13,
      section: '简单的主谓宾结构',
      zh: '平等接受教育可以帮助解决学生学习成绩不好的问题',
      reference: 'Equal access to education can help tackle educational underachievement',
      focusPoints: [
        { type: 'preposition', note: 'access 作名词时固定搭配介词 to（equal access to education）' },
        { type: 'collocation', note: '“解决问题”用 tackle/address/solve；help 后可接不带 to 的动词原形' }
      ],
      acceptableVariants: [
        "Equal access to education can help tackle the issue of students' academic underachievement.",
        'Providing equal access to education can help address poor academic performance among students.',
        'Equal educational opportunities can help solve the problem of students underperforming.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Equal access of education can help solve the problem.', explanation: 'access 表示“获取/接受的机会”时固定搭配介词 to，不用 of。' },
        { type: 'chinglish', wrong: 'Equal accept education can help solve students bad grades.', explanation: '“平等接受教育”作主语不能用动词原形堆砌，应用名词短语 equal access to education。' }
      ]
    },
    {
      id: 14,
      section: '简单的主谓宾结构',
      zh: '接触不同的文化可以促进创新',
      reference: 'Exposure to different cultures can encourage creativity',
      focusPoints: [
        { type: 'preposition', note: 'exposure 固定搭配介词 to（exposure to different cultures）' },
        { type: 'number', note: 'culture 指不同国家或群体的文化时可用复数 cultures' }
      ],
      acceptableVariants: [
        'Exposure to different cultures can promote innovation.',
        'Being exposed to diverse cultures can foster creativity.',
        'Experiencing different cultures encourages creative thinking.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Exposure with different cultures can encourage creativity.', explanation: 'exposure 固定搭配介词 to，不用 with 或 in。' },
        { type: 'chinglish', wrong: 'Touch different cultures can promote innovation.', explanation: '“接触文化”不能直译为 touch，应用 exposure to / being exposed to / experiencing。' }
      ]
    },
    {
      id: 15,
      section: '简单的主谓宾结构',
      zh: '政府应该重视社会福利（welfare services），尤其是医疗服务',
      reference: 'The government should give priority to welfare services, especially healthcare',
      focusPoints: [
        { type: 'collocation', note: '“重视/优先考虑”可用 give priority to / prioritize / attach importance to' },
        { type: 'syntax', note: 'especially 引出补充说明成分，其前需加逗号与主句隔开' }
      ],
      acceptableVariants: [
        'The government should prioritize welfare services, especially healthcare.',
        'Governments ought to attach greater importance to welfare services, particularly medical care.',
        'The government should place a high priority on social welfare, especially healthcare services.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'The government should give priority to welfare services especially healthcare.', explanation: 'especially 引出同位补充成分时前面应加逗号。' },
        { type: 'spelling', wrong: 'The goverment should give priority to welfare services.', explanation: 'government 中间包含字母 n，切勿漏拼为 goverment。' }
      ]
    },
    {
      id: 16,
      section: '简单的主谓宾结构',
      zh: '教育或许决定了人的工作前景',
      reference: "Education may hold the key to one's job prospects",
      focusPoints: [
        { type: 'collocation', note: 'hold the key to / shape / determine 与 job/career prospects 的地道搭配' },
        { type: 'number', note: 'prospects 表示“职业前景/前途”时通常用复数形式' }
      ],
      acceptableVariants: [
        "Education might shape one's career prospects.",
        "Education may determine a person's future job prospects.",
        "Education could play a decisive role in shaping one's career opportunities."
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: "Education may hold the key of one's job prospects.", explanation: 'the key to sth 表示“……的关键”，固定搭配介词 to，不用 of。' },
        { type: 'tense', wrong: "Education may to determine one's job prospects.", explanation: '情态动词 may 后直接接动词原形，不能加 to。' }
      ]
    },
    {
      id: 17,
      section: '简单的主谓宾结构',
      zh: '使用化石燃料会对环境造成破坏',
      reference: 'The use of fossil fuels can cause damage to the environment',
      focusPoints: [
        { type: 'collocation', note: 'cause damage to / do harm to / damage the environment 固定搭配' },
        { type: 'number', note: 'damage 不可数不加 -s；fossil fuels 指各类化石燃料常用复数' }
      ],
      acceptableVariants: [
        'Using fossil fuels can cause environmental damage.',
        'Burning fossil fuels can harm the environment.',
        'Reliance on fossil fuels can inflict serious damage on the natural environment.'
      ],
      commonPitfalls: [
        { type: 'number', wrong: 'Using fossil fuels can cause damages to the environment.', explanation: 'damage 表示“损害/破坏”时为不可数名词（damages 指赔偿金）。' },
        { type: 'spelling', wrong: 'The use of fossil fuels harms the enviroment.', explanation: 'environment 中间有 n，切勿误拼为 enviroment。' }
      ]
    },
    {
      id: 18,
      section: '简单的主谓宾结构',
      zh: '建造住宅楼有助于解决城市的拥挤问题',
      reference: 'Building apartment blocks helps (to) solve overcrowding in cities',
      focusPoints: [
        { type: 'syntax', note: '动名词短语 Building apartment blocks 作主语时视为单数，谓语用 helps' },
        { type: 'collocation', note: '“缓解/解决拥挤”用 alleviate/ease/solve overcrowding 或 urban congestion' }
      ],
      acceptableVariants: [
        'Constructing residential buildings helps alleviate urban congestion.',
        'Building apartment blocks can help relieve overcrowding in cities.',
        'Constructing high-density housing helps address urban overcrowding.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Build apartment blocks helps solve overcrowding in cities.', explanation: '动词原形不能直接作主语，须改为动名词 Building。' },
        { type: 'syntax', wrong: 'Building apartment blocks help solve overcrowding.', explanation: '单个动名词短语作主语时，谓语动词应用第三人称单数 helps。' }
      ]
    },
    {
      id: 19,
      section: '简单的主谓宾结构',
      zh: '贫穷的人可以通过努力工作来提高其社会地位',
      reference: 'People from disadvantaged backgrounds can improve their social status by working hard.',
      focusPoints: [
        { type: 'collocation', note: '“贫穷的人”书面语常用 people from disadvantaged backgrounds / low-income individuals，“提高社会地位”用 improve/elevate social status' },
        { type: 'pos', note: '“努力工作”用 work hard，切勿误用表示“几乎不”的 work hardly' }
      ],
      acceptableVariants: [
        'The impoverished can improve their social status through hard work.',
        'People living in poverty can elevate their social standing by working hard.',
        'Disadvantaged individuals can climb the social ladder through diligent work.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Poor people can improve their social status by working hardly.', explanation: 'hardly 意为“几乎不”，表示“努力地”应使用副词 hard。' },
        { type: 'chinglish', wrong: 'Poor people can through hard work to improve their social status.', explanation: '介词短语 through hard work 不能充当谓语动词，需置于句尾或配合动词使用。' }
      ]
    },
    {
      id: 20,
      section: '简单的主谓宾结构',
      zh: '因为全球化，人们需要和来自全球不同背景的人一起工作',
      reference: 'Because of globalization, people need to work with those from diverse backgrounds',
      focusPoints: [
        { type: 'preposition', note: 'because of / due to 后接名词 globalization，区别于连词 because 接从句' },
        { type: 'collocation', note: '“来自不同背景的人”用 people/individuals/those from diverse backgrounds' }
      ],
      acceptableVariants: [
        'Due to globalization, people need to work with individuals from diverse backgrounds around the world.',
        'Because of globalisation, people increasingly need to collaborate with colleagues from different backgrounds.',
        'Globalization requires people to work alongside individuals from various cultural backgrounds.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Because globalization, people need to work with others.', explanation: 'because 后须接完整从句；接名词短语必须用 because of 或 due to。' },
        { type: 'chinglish', wrong: 'Because of globalization, so people need to work together.', explanation: '英语中表示因果的介词短语或从句不能与 so 连用。' }
      ]
    },
    {
      id: 21,
      section: '简单的主谓宾结构',
      zh: '我们需要采取措施去解决一些棘手的问题',
      reference: 'We need to take action to solve some thorny problems',
      focusPoints: [
        { type: 'collocation', note: '“采取措施”固定搭配为 take action / take measures / take steps，“棘手问题”用 thorny/challenging/complex problems' },
        { type: 'syntax', note: 'need to do 表“需要做”，后接目的不定式 to solve/address' }
      ],
      acceptableVariants: [
        'We need to take measures to address some challenging issues.',
        'We must take steps to tackle several complex problems.',
        'Action needs to be taken to resolve some difficult issues.'
      ],
      commonPitfalls: [
        { type: 'collocation', wrong: 'We need to do measures to solve thorny problems.', explanation: '“采取措施”固定搭配动词 take（take measures / take action），不用 do。' },
        { type: 'number', wrong: 'We need to take some actions to solve a thorny problems.', explanation: 'a 后不能接复数名词 problems；泛指采取行动常用不可数 take action。' }
      ]
    },
    {
      id: 22,
      section: '简单的主谓宾结构',
      zh: '媒体通过夸大受害者的伤痛去吸引观众',
      reference: "The media attracts public attention by sensationalizing victims' suffering",
      focusPoints: [
        { type: 'collocation', note: '“吸引观众/注意”用 attract viewers / capture public attention，“夸大伤痛”用 exaggerate/sensationalize victims\' suffering' },
        { type: 'preposition', note: 'by + 动名词（by sensationalizing / by exaggerating）表示方式手段' }
      ],
      acceptableVariants: [
        'The media attracts viewers by exaggerating the pain of victims.',
        "Media outlets draw audiences by sensationalising victims' suffering.",
        "The press captures public attention by exaggerating victims' distress."
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: "The media attracts viewers by exaggerate victims' pain.", explanation: '介词 by 后须接动名词 exaggerating，不能接动词原形。' },
        { type: 'syntax', wrong: "The media attracts viewers by exaggerating victims's pain.", explanation: '以 -s 结尾的复数名词所有格只加撇号（victims\'），不加 \'s。' }
      ]
    },
    {
      id: 23,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '基因工程能让人们培养新品种农作物',
      reference: 'Genetic engineering allows people to develop new crop varieties',
      focusPoints: [
        { type: 'syntax', note: 'allow / enable sb to do sth 宾语补足语须带不定式符号 to' },
        { type: 'collocation', note: '培育农作物新品种应用 develop / breed / cultivate new crop varieties，不宜用指养育人的 nurture' }
      ],
      acceptableVariants: [
        'Genetic engineering allows people to cultivate new varieties of crops.',
        'Genetic engineering enables scientists to breed new crop varieties.',
        'Through genetic engineering, people can develop new types of crops.'
      ],
      commonPitfalls: [
        { type: 'collocation', wrong: 'Genetic engineering allows people to nurture new crop varieties.', explanation: 'nurture 多用于养育儿童或培养才能，培育农作物品种宜用 develop / breed / cultivate。' },
        { type: 'syntax', wrong: 'Genetic engineering allows people develop new crop varieties.', explanation: 'allow sb to do sth 必须保留不定式符号 to。' }
      ]
    },
    {
      id: 24,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '公司应该给有子女的女员工提供产假和其他帮助',
      reference: 'Companies should provide working mothers with maternity leave and other forms of support',
      focusPoints: [
        { type: 'preposition', note: 'provide sb with sth 与 provide sth for/to sb 两种介词搭配不可混淆' },
        { type: 'collocation', note: '“产假”固定表达为 maternity leave，“有子女的女员工”可用 working mothers / female employees with children' }
      ],
      acceptableVariants: [
        'Companies should provide maternity leave and other assistance for female employees with children.',
        'Employers ought to offer working mothers maternity leave and additional support.',
        'Businesses should grant female staff with children maternity leave and other forms of assistance.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Companies should provide working mothers maternity leave.', explanation: 'provide 不能像 give/offer 一样直接接双宾语，须用 provide sb with sth 或 provide sth for sb。' },
        { type: 'number', wrong: 'Companies should provide other supports to working mothers.', explanation: 'support 作“支持/帮助”讲通常为不可数名词，应表达为 other forms of support。' }
      ]
    },
    {
      id: 25,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '不健康的生活方式让人们处于生病的危险之中',
      reference: 'An unhealthy lifestyle may put people at risk of illness',
      focusPoints: [
        { type: 'preposition', note: 'put sb at risk of sth / expose sb to the risk of sth 固定介词搭配' },
        { type: 'article', note: '单数可数名词 lifestyle 前须加冠词 an（以元音音素开头）' }
      ],
      acceptableVariants: [
        'An unhealthy lifestyle puts people at risk of illness.',
        'Leading an unhealthy lifestyle exposes people to the risk of developing diseases.',
        'Unhealthy habits can leave individuals vulnerable to illness.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'A unhealthy lifestyle puts people at risk of illness.', explanation: 'unhealthy 以元音音素开头，不定冠词应用 an。' },
        { type: 'preposition', wrong: 'An unhealthy lifestyle puts people in risk to illness.', explanation: '“处于……风险中”固定搭配为 at risk of，不用 in risk to。' }
      ]
    },
    {
      id: 26,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '奖学金可以鼓励更多的学生去学习研究生课程',
      reference: 'Scholarships could encourage more students to take postgraduate courses',
      focusPoints: [
        { type: 'syntax', note: 'encourage sb to do sth 宾补须带不定式符号 to' },
        { type: 'collocation', note: '“奖学金”用 scholarships（不与政府助学金 grants 混淆），“攻读研究生”用 take postgraduate courses / pursue graduate studies' }
      ],
      acceptableVariants: [
        'Scholarships can encourage more students to pursue postgraduate studies.',
        'Offering scholarships can motivate more graduates to enrol in master programmes.',
        'Scholarships may inspire a greater number of students to undertake graduate-level courses.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Scholarships can encourage more students taking postgraduate courses.', explanation: 'encourage sb 后须接不定式 to do，不用动名词 doing。' },
        { type: 'collocation', wrong: 'Government grants could encourage more students to study postgraduate.', explanation: '“奖学金”应译为 scholarships；postgraduate 后需接名词 courses / studies。' }
      ]
    },
    {
      id: 27,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '社区改造为罪犯提供了获得职业技能的机会',
      reference: 'Community service provides offenders with opportunities to acquire transferable skills',
      focusPoints: [
        { type: 'preposition', note: 'provide sb with sth 固定介词搭配' },
        { type: 'collocation', note: '“社区改造/服务”用 community service，“获得职业技能”用 acquire/gain vocational or transferable skills' }
      ],
      acceptableVariants: [
        'Community service gives offenders the chance to gain vocational skills.',
        'Community rehabilitation programmes offer offenders opportunities to acquire job skills.',
        'Through community service, offenders can develop practical vocational skills.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Community service provides offenders opportunities to gain skills.', explanation: 'provide 接人和物时须加介词 with（provide sb with sth）。' },
        { type: 'spelling', wrong: 'Community service gives offenders oppertunities to learn skills.', explanation: 'opportunity 拼写为 o-p-p-o-r-t-u-n-i-t-y，切勿误拼为 oppertunity。' }
      ]
    },
    {
      id: 28,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '法律应该将醉驾定为刑事犯罪',
      reference: 'Legislation should make drink driving a criminal offense/offence',
      focusPoints: [
        { type: 'collocation', note: '“醉驾”英式用 drink driving，美式用 drunk driving；“定为刑事犯罪”用 make ... a criminal offence / classify ... as a criminal offence' },
        { type: 'syntax', note: 'make + 宾语 + 名词宾补（make drink driving a criminal offence）' }
      ],
      acceptableVariants: [
        'Laws should classify drunk driving as a criminal offence.',
        'Legislation ought to make drunk driving a criminal offense.',
        'The law should treat drink driving as a serious criminal offence.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Law should make drunk driving to be a crime.', explanation: 'make + 宾语 + 名词宾补中间不加 to be。' },
        { type: 'article', wrong: 'Legislation should make drink driving criminal offence.', explanation: 'offence 为单数可数名词，其前须加不定冠词 a。' }
      ]
    },
    {
      id: 29,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '乡村地区给人们提供远离现代生活的压力和噪声的机会',
      reference: 'Rural areas provide people with opportunities to escape the pressure and noise of modern life',
      focusPoints: [
        { type: 'article', note: '有后置定语 of modern life 特指“现代生活的压力和噪声”，前面须加定冠词 the' },
        { type: 'number', note: 'noise 泛指噪声时不可数，不加复数 -s' }
      ],
      acceptableVariants: [
        'Rural areas give people the chance to escape the stress and noise of modern life.',
        'The countryside offers residents an opportunity to get away from the pressures and noise of modern living.',
        'Living in rural areas allows people to take a break from the stress and noise of modern life.'
      ],
      commonPitfalls: [
        { type: 'number', wrong: 'Rural areas help people escape pressure and noises of modern life.', explanation: '特指现代生活的压力与噪声需加 the，且泛指噪声 noise 不可数不加 -s。' },
        { type: 'preposition', wrong: 'Rural areas help people escape of modern stress.', explanation: 'escape 作及物动词直接接宾语，或用不及物搭配 escape from，不用 escape of。' }
      ]
    },
    {
      id: 30,
      section: '主语 + 及物动词 + 宾语 + 宾语补足语',
      zh: '人口老龄化促使国家提高法定退休年龄（statutory retirement age）',
      reference: 'The ageing population has prompted countries to raise the statutory retirement age',
      focusPoints: [
        { type: 'article', note: 'statutory retirement age 为特指单数可数名词，须加定冠词 the' },
        { type: 'syntax', note: 'prompt / force / compel sb to do sth 宾补带不定式 to' }
      ],
      acceptableVariants: [
        'The ageing population is prompting countries to raise the statutory retirement age.',
        'An aging population has pushed many nations to increase the legal retirement age.',
        'Population ageing has compelled governments to extend the statutory retirement age.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'The ageing population has prompted countries to raise statutory retirement age.', explanation: 'statutory retirement age 前不能省去定冠词 the。' },
        { type: 'collocation', wrong: 'The ageing population prompted countries to rise the retirement age.', explanation: 'rise 是不及物动词，表示“提高某物”应使用及物动词 raise。' }
      ]
    },
    {
      id: 31,
      section: '主语 + 及物动词 + 间接宾语 + 直接宾语',
      zh: '政府应该给一些城市提供资金去保护历史建筑（historic buildings）',
      reference: 'Governments should offer some cities funds to preserve historic buildings',
      focusPoints: [
        { type: 'syntax', note: 'offer sb sth 双宾语结构，或转换为 provide sth for/to sb' },
        { type: 'collocation', note: '“保护历史建筑”常用 preserve/protect historic buildings' }
      ],
      acceptableVariants: [
        'The government should provide funds to some cities to preserve historic buildings.',
        'Governments ought to allocate funding to certain cities to protect historic buildings.',
        'Authorities should grant financial support to some cities for preserving historic architecture.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'The government should provide some cities funds to protect historic buildings.', explanation: 'provide 不能直接接双宾语，须改用 offer some cities funds 或 provide some cities with funds。' },
        { type: 'spelling', wrong: 'Goverments should offer funds to preserve historic buildings.', explanation: 'government 易漏拼字母 n。' }
      ]
    },
    {
      id: 32,
      section: '被动语态',
      zh: '学校应该允许老师强制捣蛋的小孩离开教室',
      reference: 'Teachers should be permitted to use force to remove disruptive children from the classroom',
      focusPoints: [
        { type: 'article', note: '泛指“捣蛋的孩子”用复数 disruptive children，不加特指冠词 the' },
        { type: 'syntax', note: '被动结构 be permitted/allowed to do sth 与使役结构 make sb do sth（不带 to）' }
      ],
      acceptableVariants: [
        'Schools should allow teachers to make disruptive children leave the classroom.',
        'Teachers ought to be allowed to remove disruptive pupils from the classroom.',
        'Schools should permit teachers to ask unruly students to leave the classroom.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'Teachers should be permitted to remove the disruptive children from the classroom.', explanation: '泛指一类捣蛋的孩子时，复数名词前不加定冠词 the。' },
        { type: 'syntax', wrong: 'Schools should allow teachers to make disruptive children to leave.', explanation: '使役动词 make 后接不带 to 的动词原形（make sb leave）。' }
      ]
    },
    {
      id: 33,
      section: '被动语态',
      zh: '农村的失业问题在某种程度上可以通过城乡转移（rural-to-urban shift）来解决',
      reference: 'Unemployment in rural areas can be addressed partially by the rural-to-urban shift',
      focusPoints: [
        { type: 'syntax', note: '情态动词被动语态 can be addressed / alleviated / solved' },
        { type: 'collocation', note: '“在某种程度上”用 partially / partly / to some extent' }
      ],
      acceptableVariants: [
        'The issue of unemployment in rural areas can be addressed to some extent through the rural-to-urban shift.',
        'Rural unemployment can be partly alleviated by rural-to-urban migration.',
        'Unemployment in the countryside may be partially solved through the shift from rural to urban areas.'
      ],
      commonPitfalls: [
        { type: 'tense', wrong: 'Rural unemployment can be address by the rural-to-urban shift.', explanation: '被动语态 be 后须接过去分词 addressed，而非动词原形。' },
        { type: 'chinglish', wrong: 'Rural unemployment can solve through the rural-to-urban shift.', explanation: '失业问题是“被解决”，须使用被动语态 can be solved。' }
      ]
    },
    {
      id: 34,
      section: '被动语态',
      zh: '高层建筑有时候被认为是影响市容的东西（eyesore）',
      reference: 'High-rise buildings are sometimes regarded as eyesores of the city',
      focusPoints: [
        { type: 'collocation', note: '“被认为”可用 be regarded as / be seen as / be viewed as / be considered（consider 后通常不加 as）' },
        { type: 'number', note: '主语 High-rise buildings 为复数，表语 eyesores 也应保持复数一致' }
      ],
      acceptableVariants: [
        'High-rise buildings are sometimes considered eyesores that spoil the cityscape.',
        'Skyscrapers are occasionally viewed as urban eyesores.',
        'Tall buildings are sometimes seen as eyesores that mar the appearance of a city.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'High-rise buildings are sometimes regarded to eyesores.', explanation: 'regard 固定搭配介词 as（be regarded as），不用 to。' },
        { type: 'number', wrong: 'High-rise buildings are sometimes regarded as eyesore.', explanation: 'eyesore 是可数名词，对应复数主语须用复数 eyesores。' }
      ]
    },
    {
      id: 35,
      section: '被动语态',
      zh: '太空科技的投资应该获得政府的支持',
      reference: 'Investment in space technology should be supported by the government',
      focusPoints: [
        { type: 'article', note: 'investment 泛指“投资”时为不可数名词，句首不加定冠词 the' },
        { type: 'preposition', note: 'investment 后接投资领域固定搭配介词 in（investment in space technology）' }
      ],
      acceptableVariants: [
        'Space technology investments should be supported by the government.',
        'Investment in space exploration deserves government backing.',
        'The government should financially support investment in space technology.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'The investment in space technology should be supported by the government.', explanation: '泛指太空科技投资时，不可数名词 investment 前不加 the。' },
        { type: 'preposition', wrong: 'Investment on space technology should be supported by the government.', explanation: 'invest / investment 固定搭配介词 in，不用 on。' }
      ]
    },
    {
      id: 36,
      section: '被动语态',
      zh: '历史文物因为其历史重要性而被保存',
      reference: 'Historic relics should be preserved for their historic significance',
      focusPoints: [
        { type: 'pos', note: '区分 historic（有重大历史意义的）与 historical（与历史相关的）' },
        { type: 'syntax', note: '被动语态 be preserved / be conserved 搭配原因介词 for / due to' }
      ],
      acceptableVariants: [
        'Historical artifacts are preserved due to their historical significance.',
        'Historic artefacts are conserved because of their historical importance.',
        'Cultural relics should be preserved for their historic value.'
      ],
      commonPitfalls: [
        { type: 'tense', wrong: 'Historic relics should be preserve for their historic significance.', explanation: '被动语态中 be 后必须用过去分词 preserved。' },
        { type: 'preposition', wrong: 'Historic relics are preserved due for their historic importance.', explanation: '“由于”固定搭配为 due to，不用 due for。' }
      ]
    },
    {
      id: 37,
      section: '被动语态',
      zh: '学校活动的设置要让孩子体会到成就感，提升他们的幸福感',
      reference: 'Sports or other school activities can be designed to give children a sense of accomplishment and to promote their well-being',
      focusPoints: [
        { type: 'collocation', note: 'a sense of accomplishment/achievement（成就感）与 promote/enhance well-being（提升幸福感）' },
        { type: 'syntax', note: 'be designed to do sth 被动语态与并列不定式结构' }
      ],
      acceptableVariants: [
        'School activities should be designed so that children feel a sense of achievement and enjoy greater well-being.',
        'School programmes ought to be designed to give students a sense of accomplishment and boost their well-being.',
        'Extracurricular activities should be structured to foster a sense of achievement and enhance children’s happiness.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'School activities should give children sense of achievement.', explanation: 'a sense of achievement 为固定搭配，不可漏掉不定冠词 a。' },
        { type: 'syntax', wrong: 'School activities should design to promote well-being.', explanation: '活动是“被设置/设计”的，须用被动语态 be designed to。' }
      ]
    },
    {
      id: 38,
      section: '被动语态',
      zh: '一些员工被鼓励去打破陈规',
      reference: 'Some employees are encouraged to break the mould',
      focusPoints: [
        { type: 'collocation', note: '“打破陈规”地道表达为 break the mould/mold、break conventions 或 challenge traditional norms' },
        { type: 'syntax', note: 'be encouraged to do sth 被动语态结构' }
      ],
      acceptableVariants: [
        'Some employees are encouraged to break conventions.',
        'Some staff members are encouraged to break the mold.',
        'Certain employees are motivated to challenge conventional ways of thinking.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Some employees are encouraged break the mould.', explanation: 'be encouraged 后须接带 to 的不定式（to break）。' },
        { type: 'tense', wrong: 'Some employees are encourage to break conventions.', explanation: '被动语态 be 后须使用过去分词 encouraged。' }
      ]
    },
    {
      id: 39,
      section: '被动语态',
      zh: '因为堵车，上下班的时间变得更长了',
      reference: 'Commuting time has been prolonged because of traffic congestion',
      focusPoints: [
        { type: 'tense', note: '现在完成时被动语态 has been prolonged 或现在完成时 have become longer 体现持续至今的变化' },
        { type: 'collocation', note: '“上下班时间”用 commuting time / daily commutes，“堵车”用 traffic congestion / traffic jams' }
      ],
      acceptableVariants: [
        'Due to traffic congestion, commuting times have become longer.',
        'Traffic jams have lengthened daily commuting times.',
        'Commuters spend longer travelling to and from work because of heavy traffic.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Because of traffic jam, so commuting time becomes longer.', explanation: 'because of 不能与 so 连用；traffic jam 为可数名词，泛指须用复数 traffic jams 或不可数 traffic congestion。' },
        { type: 'syntax', wrong: 'Commuting time has been prolonged because traffic congestion.', explanation: 'because 后接从句，接名词短语须用 because of 或 due to。' }
      ]
    },
    {
      id: 40,
      section: '被动语态',
      zh: '电脑技能可以运用到学习和工作中',
      reference: "Computer skills can be applied to people's studies as well as their working lives",
      focusPoints: [
        { type: 'preposition', note: 'apply sth to sth（把……运用到……）固定搭配介词 to，不用 in' },
        { type: 'syntax', note: '情态动词被动语态 can be applied to' }
      ],
      acceptableVariants: [
        'Computer skills can be applied to learning and work.',
        'Digital skills can be applied to both academic studies and the workplace.',
        'People can apply computer skills to their studies as well as their careers.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Computer skills can be applied in studies and work.', explanation: '“将技能应用于某领域”固定搭配为 apply ... to ...，不用 apply in。' },
        { type: 'chinglish', wrong: 'Computer skills can apply to learning and work.', explanation: '技能是“被运用”，应用被动语态 can be applied to。' }
      ]
    },
    {
      id: 41,
      section: '被动语态',
      zh: '大部分的环境破坏都可以归咎于人类的活动',
      reference: 'Most environmental degradation is attributed to human activities.',
      focusPoints: [
        { type: 'collocation', note: '“归咎于”固定搭配为 be attributed to / be blamed on' },
        { type: 'syntax', note: '泛指“大部分……”直接用 most + 名词，不用 most of + 无限定词名词' }
      ],
      acceptableVariants: [
        'Most environmental damage can be attributed to human activities.',
        'The majority of environmental destruction stems from human activity.',
        'Human activities are largely responsible for environmental degradation.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Most of environmental degradation is attributed to human activities.', explanation: 'most of 后须接限定词（the/these 等），泛指直接说 most environmental degradation。' },
        { type: 'preposition', wrong: 'Most environmental damage is attributed by human activities.', explanation: 'attribute sth to sth 的被动形式是 be attributed to，不用 by。' }
      ]
    },
    {
      id: 42,
      section: '被动语态',
      zh: '许多孩子每天接触暴力内容',
      reference: 'Many children are exposed to violent content every day',
      focusPoints: [
        { type: 'pos', note: '区分副词短语 every day（每天，作状语）与形容词 everyday（日常的，作定语）' },
        { type: 'preposition', note: 'be exposed to 固定搭配介词 to' }
      ],
      acceptableVariants: [
        'Many children are exposed to violent content on a daily basis.',
        'Numerous children encounter violent content every day.',
        'A large number of children view violent material daily.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Many children are exposed to violent content everyday.', explanation: 'everyday 是形容词，作时间状语“每天”须分开写为 every day。' },
        { type: 'pos', wrong: 'Many children are exposed to violence content every day.', explanation: '修饰名词 content 应用形容词 violent，而非名词 violence。' }
      ]
    },
    {
      id: 43,
      section: '被动语态',
      zh: '家庭环境被认为是小孩成长最重要的影响因素',
      reference: "The family environment is widely thought/believed to be the most important influence on children's development",
      focusPoints: [
        { type: 'preposition', note: 'influence / impact 后接对象固定搭配介词 on（influence on children\'s development）' },
        { type: 'syntax', note: 'be thought/believed to be 或 be considered + 名词短语表示“被认为是”' }
      ],
      acceptableVariants: [
        "The family environment is considered the most important factor in a child's upbringing.",
        "A child's home environment is widely believed to be the most crucial influence on their development.",
        "Family background is widely regarded as the primary factor shaping children's growth."
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: "The family environment is the most important influence to children's growth.", explanation: '名词 influence 后接影响对象固定搭配介词 on，不用 to。' },
        { type: 'syntax', wrong: "The family environment is believed that it is the most important factor.", explanation: '被动句中主语已提前，应接不定式 to be，或改用 It is believed that...。' }
      ]
    },
    {
      id: 44,
      section: '被动语态',
      zh: '随着越来越多的年轻人参加志愿者工作，社区的凝聚力（cohesion）会加强',
      reference: 'With an increasing number of young people participating in volunteer work, community cohesion will be enhanced',
      focusPoints: [
        { type: 'preposition', note: 'participate / engage 固定搭配介词 in（participating in volunteer work）' },
        { type: 'syntax', note: 'with 复合结构（with + 名词 + doing）或 as 引导时间状语从句，注意不可将两者混用成逗号拼接句' }
      ],
      acceptableVariants: [
        'As more and more young people engage in volunteer work, the cohesion of the community will be strengthened.',
        'With growing numbers of young people taking part in volunteering, community cohesion will improve.',
        'As an increasing number of youths participate in voluntary work, social cohesion in the community will be reinforced.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'As more young people participate on volunteer work, cohesion improves.', explanation: 'participate 固定搭配介词 in，不用 on 或 at。' },
        { type: 'syntax', wrong: 'With more young people participate in volunteer work, cohesion will increase.', explanation: 'with 是介词，后面接名词 + 分词（participating），不能接谓语动词原形 participate。' }
      ]
    },
    {
      id: 45,
      section: '被动语态',
      zh: '移民有时候被认为是对社会团结的一个威胁',
      reference: 'Immigrants are sometimes regarded as a threat to social cohesion',
      focusPoints: [
        { type: 'collocation', note: '“被认为”用 be regarded as / be seen as，不用语气过强且表公认事实的 be recognized as' },
        { type: 'preposition', note: 'a threat to sth 固定搭配介词 to' }
      ],
      acceptableVariants: [
        'Immigration is sometimes seen as a threat to social cohesion.',
        'Immigrants are occasionally viewed as a threat to social unity.',
        'Migrants are sometimes perceived as undermining social cohesion.'
      ],
      commonPitfalls: [
        { type: 'collocation', wrong: 'Immigrants are sometimes recognized as a threat to social cohesion.', explanation: 'be recognized as 意为“被公认为”，隐含事实认可；表示主观“被看作”应用 be regarded as / be seen as。' },
        { type: 'article', wrong: 'Immigrants are sometimes regarded as threat to social cohesion.', explanation: 'threat 为可数名词单数，前面不可遗漏不定冠词 a。' }
      ]
    },
    {
      id: 46,
      section: '主语 + 不及物动词',
      zh: '没有受过高等教育的年轻人只能找到低技术含量的工作',
      reference: 'Young people without tertiary education qualifications normally end up working in low-skilled jobs',
      focusPoints: [
        { type: 'collocation', note: 'end up doing sth（最终只能……）与 low-skilled jobs（低技术含量工作）' },
        { type: 'syntax', note: '介词短语 without tertiary education 作后置定语修饰 young people' }
      ],
      acceptableVariants: [
        'Young people without higher education are limited to jobs with low skill requirements.',
        'Young adults lacking a university education often end up taking low-skilled jobs.',
        'Without tertiary education, young people are usually confined to low-skilled employment.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Young people without higher education end up to work in low-skilled jobs.', explanation: 'end up 后须接动名词 working，不用不定式 to work。' },
        { type: 'chinglish', wrong: 'Young people no higher education can only find low-skilled jobs.', explanation: '不能直接用 no 连接名词作定语，应用介词 without 或定语从句 who lack。' }
      ]
    },
    {
      id: 47,
      section: '主语 + 不及物动词',
      zh: '一些人不支持转基因食品',
      reference: 'Some people disapprove of genetically modified food',
      focusPoints: [
        { type: 'preposition', note: 'disapprove 固定搭配介词 of；be opposed 固定搭配介词 to' },
        { type: 'collocation', note: '“转基因食品”标准表达为 genetically modified (GM) food' }
      ],
      acceptableVariants: [
        'Some people are opposed to genetically modified food.',
        'Certain individuals object to genetically modified crops and food.',
        'Some people do not support the use of genetically modified food.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Some people disapprove genetically modified food.', explanation: 'disapprove 为不及物动词，表示“不赞成某事”须加介词 of。' },
        { type: 'preposition', wrong: 'Some people are opposed against genetically modified food.', explanation: 'be opposed 固定搭配介词 to，不用 against。' }
      ]
    },
    {
      id: 48,
      section: '主语 + 不及物动词',
      zh: '旅游景点竭力满足游客的需要和品味',
      reference: "Tourist spots endeavor to cater for tourists' needs and tastes",
      focusPoints: [
        { type: 'preposition', note: 'cater for/to 表示“迎合/满足需求”，endeavor/strive 后接不定式 to do' },
        { type: 'collocation', note: '“旅游景点”用 tourist attractions / tourist spots，“满足需要和品味”用 meet/cater for needs and tastes' }
      ],
      acceptableVariants: [
        'Tourist attractions strive to meet the needs and tastes of visitors.',
        "Tourist destinations endeavour to cater to travellers' needs and preferences.",
        "Scenic spots make every effort to satisfy tourists' diverse needs and tastes."
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: "Tourist spots strive to cater tourists' needs and tastes.", explanation: 'cater 是不及物动词，后面须加介词 for 或 to。' },
        { type: 'syntax', wrong: "Tourist attractions try to meet tourists's needs.", explanation: '以 -s 结尾的复数名词所有格直接加撇号（tourists\'）。' }
      ]
    },
    {
      id: 49,
      section: '主语 + 不及物动词',
      zh: '在竞争激烈的社会，有工作的成年人往往关注职业发展',
      reference: 'In a highly competitive society, working adults usually focus on career advancement',
      focusPoints: [
        { type: 'preposition', note: 'focus / concentrate 固定搭配介词 on' },
        { type: 'pos', note: '修饰形容词 competitive 表示“高度地”用副词 highly，不用 high' }
      ],
      acceptableVariants: [
        'In a competitive society, working adults often focus on career development.',
        'In a highly competitive world, employed adults tend to concentrate on career progression.',
        'Working adults in a competitive society typically prioritize their career advancement.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'In a high competitive society, working adults focus on career development.', explanation: '修饰形容词 competitive 须用副词 highly，不可用 high。' },
        { type: 'preposition', wrong: 'Working adults usually focus in career advancement.', explanation: 'focus 固定搭配介词 on，不用 in 或 about。' }
      ]
    },
    {
      id: 50,
      section: '主语 + 不及物动词',
      zh: '审美观是因为文化而异的',
      reference: 'Perception of beauty differs from culture to culture',
      focusPoints: [
        { type: 'collocation', note: '“因文化而异”地道表达为 differ/vary from culture to culture 或 vary across cultures' },
        { type: 'preposition', note: 'differ from / vary across 介词搭配' }
      ],
      acceptableVariants: [
        'Ideas of beauty vary from culture to culture.',
        'Standards of beauty differ across cultures.',
        'Perceptions of beauty vary depending on cultural background.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Perceptions of beauty differ with culture to culture.', explanation: '固定搭配为 differ from culture to culture，不用 with。' },
        { type: 'chinglish', wrong: 'Beauty views are different because culture.', explanation: '“审美观”应译为 perceptions/standards of beauty；because 后不能直接接名词 culture。' }
      ]
    },
    {
      id: 51,
      section: '主语 + 不及物动词',
      zh: '因为费用的下降，航空业最近几十年发展的很快',
      reference: 'Because of low-cost carriers, the aviation industry has developed at an astounding pace over the past few decades',
      focusPoints: [
        { type: 'tense', note: 'over the past few decades / in recent decades 搭配现在完成时 has developed / has grown' },
        { type: 'spelling', note: '航空公司为 carriers，切勿误拼为动词第三人称 carries' }
      ],
      acceptableVariants: [
        'Due to the decrease in costs, the aviation industry has developed rapidly in recent decades.',
        'Thanks to falling airfares, the airline industry has expanded rapidly over the past few decades.',
        'Because of lower ticket prices, the aviation sector has grown at a remarkable pace in recent decades.'
      ],
      commonPitfalls: [
        { type: 'spelling', wrong: 'Because of low-cost carries, the aviation industry has grown fast.', explanation: '“航空公司/承运商”应拼写为 carriers，而非 carries。' },
        { type: 'tense', wrong: 'The aviation industry developed rapidly over the past few decades.', explanation: 'over the past few decades 强调持续至今，通常使用现在完成时 has developed。' }
      ]
    },
    {
      id: 52,
      section: '主语 + 不及物动词',
      zh: '动物实验有时候检验不出药物的副作用',
      reference: 'Animal experiments sometimes fail to detect the undesirable side effects of drugs',
      focusPoints: [
        { type: 'collocation', note: 'fail to detect / fail to reveal（未能检测出）与 side effects / adverse effects（副作用）' },
        { type: 'pos', note: '“副作用”名词用 effects，不误用动词 affects' }
      ],
      acceptableVariants: [
        'Animal testing does not always reveal the adverse effects of medicines.',
        'Animal experiments occasionally fail to identify the side effects of drugs.',
        'Testing on animals sometimes fails to uncover harmful side effects of pharmaceuticals.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Animal experiments sometimes fail to detect side affects of drugs.', explanation: '“副作用”应使用名词 side effects，affect 是动词。' },
        { type: 'syntax', wrong: 'Animal experiments sometimes fail detecting side effects.', explanation: 'fail 表示“未能做到”时后接不定式 to do，不用动名词。' }
      ]
    },
    {
      id: 53,
      section: '主语 + 不及物动词',
      zh: '非法捕杀导致某些动物的灭亡',
      reference: 'Some animals have died out because of illegal hunting',
      focusPoints: [
        { type: 'collocation', note: '“灭亡”可用不及物短语 die out 或名词短语 result in / lead to the extinction of' },
        { type: 'preposition', note: 'result in（导致）与 because of（因为）介词搭配' }
      ],
      acceptableVariants: [
        'Illegal hunting results in the extinction of certain animals.',
        'Illegal poaching has driven some animal species to extinction.',
        'Certain wildlife species have become extinct due to illegal hunting.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Illegal hunting results to the extinction of some animals.', explanation: '“导致”固定搭配为 result in，不用 result to。' },
        { type: 'syntax', wrong: 'Some animals have been died out because of illegal hunting.', explanation: 'die out 是不及物动词短语，没有被动语态。' }
      ]
    },
    {
      id: 54,
      section: '主语 + 不及物动词',
      zh: '电脑对人类交流技能的影响随着年龄而变化',
      reference: 'The impact of computers on communication skills varies with age',
      focusPoints: [
        { type: 'preposition', note: 'impact on（对……的影响）与 vary with age（随年龄而变化，不用 across ages）' },
        { type: 'syntax', note: '主语核心词为单数 The impact，谓语动词须用第三人称单数 varies' }
      ],
      acceptableVariants: [
        'The impact of computers on human communication skills varies with age.',
        'The effect of computers on communication skills differs according to age.',
        'How computers affect interpersonal communication skills changes with age.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'The impact of computers on communication skills varies across ages.', explanation: '“随年龄变化”应使用 vary with age，across ages 易误解为“跨越不同时代”。' },
        { type: 'syntax', wrong: 'The impact of computers on communication skills vary with age.', explanation: '主语中心词是单数 impact，谓语动词须用单数 varies。' }
      ]
    },
    {
      id: 55,
      section: '主系表结构',
      zh: '很多女孩都不愿意在男人居多的行业里（male-dominated world）找工作',
      reference: 'Many girls are not willing to seek employment in a male-dominated world',
      focusPoints: [
        { type: 'collocation', note: '“不愿意做”用 be unwilling/reluctant to do，“找工作”书面语用 seek employment / pursue careers' },
        { type: 'pos', note: '复合成形容词 male-dominated 作前置定语需加连字符' }
      ],
      acceptableVariants: [
        'Many girls are unwilling to seek employment in male-dominated industries.',
        'Many young women are reluctant to pursue careers in male-dominated fields.',
        'A large number of women hesitate to look for jobs in male-dominated sectors.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Many girls are reluctance to work in male-dominated industries.', explanation: '系动词 be 后作表语须用形容词 reluctant，不可用名词 reluctance。' },
        { type: 'syntax', wrong: 'Many girls are unwilling seeking employment in male-dominated fields.', explanation: 'be unwilling / reluctant 后须接不定式 to do。' }
      ]
    },
    {
      id: 56,
      section: '主系表结构',
      zh: '学校的主要功能是给下一代传授知识（impart knowledge）',
      reference: 'The main function of schools is to impart knowledge to the next generation',
      focusPoints: [
        { type: 'number', note: 'knowledge 不可数不加 -s；泛指“学校”用复数 schools' },
        { type: 'preposition', note: 'impart sth to sb（向……传授）固定搭配介词 to' }
      ],
      acceptableVariants: [
        'The primary function of schools is to impart knowledge to the next generation.',
        'The main role of schools is to pass on knowledge to future generations.',
        'Schools primarily serve to transmit knowledge to the next generation.'
      ],
      commonPitfalls: [
        { type: 'number', wrong: 'The main function of school is to impart knowledges to the next generation.', explanation: 'knowledge 不可数不加 -s，且可数名词 school 泛指应用复数 schools。' },
        { type: 'spelling', wrong: 'Schools impart knowlege to the next generation.', explanation: 'knowledge 中间含字母 d，切勿漏拼。' }
      ]
    },
    {
      id: 57,
      section: '主系表结构',
      zh: '艺术不属于学校的主科',
      reference: 'The arts are not among the core subjects at school',
      focusPoints: [
        { type: 'article', note: 'among 后特指“学校的主科”须加定冠词 the（among the core subjects）' },
        { type: 'syntax', note: 'The arts（艺术学科总称）作主语配复数 are；Art（不可数单数）作主语配单数 is' }
      ],
      acceptableVariants: [
        'Art is not considered a core subject in schools.',
        'Art is not regarded as one of the main subjects at school.',
        'The arts are excluded from the core curriculum in many schools.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'The arts are not among core subjects at school.', explanation: 'among 后特指“主科”集合，应加上定冠词 the。' },
        { type: 'preposition', wrong: 'Art does not belong of the core subjects.', explanation: 'belong 固定搭配介词 to（belong to），不用 of。' }
      ]
    },
    {
      id: 58,
      section: '主系表结构',
      zh: '因为经济前景（economic outlook）不够明朗，很多公司不太可能招聘新的职员',
      reference: 'Because of the uncertainty about the economic outlook, many companies are unlikely to recruit new employees',
      focusPoints: [
        { type: 'collocation', note: 'be unlikely to do（不太可能做）与 recruit/hire new employees（招聘新员工）' },
        { type: 'preposition', note: 'because of / due to 接名词短语，uncertainty about/over 介词搭配' }
      ],
      acceptableVariants: [
        'Due to the unclear economic outlook, many companies are less likely to hire new employees.',
        'Because the economic outlook remains uncertain, many firms are reluctant to recruit new staff.',
        'Given the uncertain economic outlook, businesses are unlikely to take on new workers.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Because of the uncertain economic outlook, so companies will not hire.', explanation: 'because of 引导原因状语时不能与 so 连用。' },
        { type: 'pos', wrong: 'Because of the unclear economical outlook, firms rarely hire.', explanation: '“经济前景”用 economic outlook，不用 economical。' }
      ]
    },
    {
      id: 59,
      section: '主系表结构',
      zh: '空运可能产生很多温室气体',
      reference: 'Air freight is likely to produce enormous amounts of greenhouse gases',
      focusPoints: [
        { type: 'collocation', note: 'enormous 修饰“数量”而非气体本身，应说 enormous amounts of greenhouse gases' },
        { type: 'collocation', note: '“产生温室气体”用 produce / generate / emit greenhouse gases' }
      ],
      acceptableVariants: [
        'Air transport may generate a significant amount of greenhouse gases.',
        'Air freight is likely to emit huge quantities of greenhouse gases.',
        'Transporting goods by air can produce massive greenhouse gas emissions.'
      ],
      commonPitfalls: [
        { type: 'collocation', wrong: 'Air freight is likely to create enormous greenhouse gases.', explanation: 'enormous 不能直接修饰气体本身，须搭配量词 enormous amounts of。' },
        { type: 'syntax', wrong: 'Air freight is possible to produce greenhouse gases.', explanation: '表示“某事物有可能做……”用 be likely to do，不用 sth is possible to do。' }
      ]
    },
    {
      id: 60,
      section: '主系表结构',
      zh: '孩子很可能有行为问题',
      reference: 'Some children are likely to have behavioral/behavioural problems',
      focusPoints: [
        { type: 'collocation', note: 'be likely to / be prone to 与 behavioural/behavioral problems（英美拼写均接受）' },
        { type: 'syntax', note: '泛指孩子可用复数 children 配复数谓语 are likely to' }
      ],
      acceptableVariants: [
        'Children are likely to develop behavioural problems.',
        'Some children are prone to having behavioral issues.',
        'Young children are likely to exhibit behavioural difficulties.'
      ],
      commonPitfalls: [
        { type: 'number', wrong: 'Children is likely to have behavioural problems.', explanation: 'children 为复数名词，系动词须用 are。' },
        { type: 'pos', wrong: 'Some children are likely to have behavior problems.', explanation: '书面语修饰 problems 更推荐用形容词 behavioural / behavioral。' }
      ]
    },
    {
      id: 61,
      section: '主系表结构',
      zh: '人口大量扩张是大量垃圾产生的原因',
      reference: 'The rapid population expansion is the main reason for the huge accumulation of waste',
      focusPoints: [
        { type: 'preposition', note: 'the reason for sth / a cause of sth 介词搭配区分' },
        { type: 'number', note: 'waste / rubbish / garbage 泛指垃圾时不可数，不加 -s' }
      ],
      acceptableVariants: [
        'The substantial expansion of population is a cause of the significant increase in waste production.',
        'Rapid population growth is the primary reason for the massive amount of waste generated.',
        'Explosive population growth accounts for the huge volume of waste produced.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Rapid population growth is the main reason of huge waste.', explanation: 'the reason 后接原因对象固定搭配介词 for，不用 of。' },
        { type: 'number', wrong: 'Population expansion causes a large number of waste.', explanation: 'waste 不可数，不能用修饰可数复数的 a large number of，应用 a large amount of。' }
      ]
    },
    {
      id: 62,
      section: '主系表结构',
      zh: '严厉的惩罚是减少犯罪率的有效手段',
      reference: 'Imposing stiff punishment is an effective method to reduce crime',
      focusPoints: [
        { type: 'collocation', note: '“严厉惩罚”用 stiff/harsh/severe punishment，“有效手段”用 an effective method/means/way of doing' },
        { type: 'article', note: 'effective 以元音音素开头，不定冠词须用 an' }
      ],
      acceptableVariants: [
        'Harsh punishment is an effective means of reducing crime rates.',
        'Severe penalties are an effective way to curb crime.',
        'Imposing strict punishments is an effective measure to deter criminal behaviour.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'Harsh punishment is a effective way to reduce crime.', explanation: 'effective 以元音音素开头，不定冠词必须用 an。' },
        { type: 'pos', wrong: 'Harsh punishment is an effectiveness way to reduce crime.', explanation: '修饰名词 way 应使用形容词 effective，不可用名词 effectiveness。' }
      ]
    },
    {
      id: 63,
      section: '主系表结构',
      zh: '我们的环境还是很糟糕',
      reference: 'Our environment is still in a dire state',
      focusPoints: [
        { type: 'collocation', note: '“状况很糟糕”书面语可用 in a dire state / in poor condition / severely degraded' },
        { type: 'spelling', note: 'environment 拼写注意中间的 n' }
      ],
      acceptableVariants: [
        'Our environment is still quite poor.',
        'The state of our environment remains dire.',
        'Our natural environment is still in a terrible condition.'
      ],
      commonPitfalls: [
        { type: 'spelling', wrong: 'Our enviroment is still in a bad state.', explanation: 'environment 切勿漏拼中间字母 n。' },
        { type: 'register', wrong: 'Our environment is still really bad.', explanation: '学术写作中避免口语化的 really bad，宜改用 in a dire state / quite poor。' }
      ]
    },
    {
      id: 64,
      section: '主系表结构',
      zh: '因为失业率高涨，大学生迫于压力而努力学习',
      reference: 'Undergraduates feel under increasing pressure to study hard, because of the soaring unemployment rate',
      focusPoints: [
        { type: 'preposition', note: 'be/feel under pressure to do sth（迫于压力做……）固定介词搭配' },
        { type: 'pos', note: '“努力学习”用 study hard，不误用 study hardly' }
      ],
      acceptableVariants: [
        'Because of the soaring unemployment rate, university students are under pressure to study hard.',
        'Rising unemployment puts undergraduates under heavy pressure to study diligently.',
        'Due to high unemployment rates, college students feel pressured to work hard.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'University students are under pressure to study hardly.', explanation: 'hardly 意为“几乎不”，表示“努力学习”须用 study hard。' },
        { type: 'chinglish', wrong: 'Because of soaring unemployment, so students study hard.', explanation: 'because of 与 so 不能同时连用。' }
      ]
    },
    {
      id: 65,
      section: '主系表结构',
      zh: '种族歧视依然非常严重',
      reference: 'Racial discrimination remains a serious problem',
      focusPoints: [
        { type: 'collocation', note: '“种族歧视”固定搭配为 racial discrimination，“依然”用系动词 remain 或 still be' },
        { type: 'syntax', note: 'remain 作系动词直接接形容词或名词短语作表语，无被动语态' }
      ],
      acceptableVariants: [
        'Racial discrimination remains very severe.',
        'Racial prejudice is still a serious issue.',
        'Discrimination based on race continues to be widespread and grave.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Race discrimination remains very serious.', explanation: '“种族歧视”习惯用形容词 racial 修饰 discrimination。' },
        { type: 'syntax', wrong: 'Racial discrimination is remained serious.', explanation: 'remain 作系动词无被动语态，直接用 remains。' }
      ]
    },
    {
      id: 66,
      section: '主系表结构',
      zh: '死记乘法表并不是提高算数能力的最好方式',
      reference: 'Learning the times table by rote is not the best way to improve numeracy',
      focusPoints: [
        { type: 'collocation', note: '“死记硬背”用 learn ... by rote / rote memorisation，“算数能力”用 numeracy / arithmetic skills' },
        { type: 'syntax', note: '动名词短语作主语配单数谓语 is not' }
      ],
      acceptableVariants: [
        'Rote memorisation of the multiplication table is not the most effective way to improve numeracy.',
        'Memorising the multiplication table by rote is not the best method to develop arithmetic skills.',
        'Learning multiplication tables mechanically is not the ideal way to enhance numerical skills.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Learn the times table by rote is not the best way.', explanation: '动词原形不能作主语，须改为动名词 Learning。' },
        { type: 'collocation', wrong: 'Deadly memorizing multiplication tables cannot improve math.', explanation: '“死记”不可直译为 deadly memorizing，地道表达为 by rote / rote memorisation。' }
      ]
    },
    {
      id: 67,
      section: '主系表结构',
      zh: '贫穷国家的首要任务是满足人们的基本生存需求',
      reference: "The top priority for deprived countries is to satisfy citizens' basic needs",
      focusPoints: [
        { type: 'collocation', note: '“首要任务”用 the top priority / the primary task，“满足基本需求”用 satisfy/meet basic needs' },
        { type: 'syntax', note: 'is to do 不定式作表语说明具体任务目标' }
      ],
      acceptableVariants: [
        'The primary task of impoverished nations is to meet the basic survival needs of their people.',
        "The foremost priority for poor countries is to fulfil their citizens' basic needs.",
        'Addressing basic survival needs should be the top priority for developing nations.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'The top priority for poor countries is satisfy basic needs.', explanation: '系动词 is 后接动词表目的任务时需用不定式 to satisfy，不能直接接动词原形。' },
        { type: 'pos', wrong: 'Poor countries must meet people basic survive needs.', explanation: '修饰名词 needs 须用名词定语 survival（basic survival needs），不能用动词 survive。' }
      ]
    },
    {
      id: 68,
      section: '主系表结构',
      zh: '转基因食品对健康的影响仍然未知',
      reference: 'The health effect of GE food remains unclear/yet to be known',
      focusPoints: [
        { type: 'syntax', note: '单数主语 The health effect / The impact 配单数系动词 remains' },
        { type: 'collocation', note: '“仍然未知”可用 remains unclear / remains uncertain / remains unknown' }
      ],
      acceptableVariants: [
        'The impact of genetically modified food on health remains uncertain.',
        'The health effects of GM food are still unknown.',
        'Whether genetically engineered food affects human health remains unclear.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'The health affect of GM food remains unknown.', explanation: '作名词“影响”应使用 effect，affect 是动词。' },
        { type: 'syntax', wrong: 'The health effect of GM food remain unclear.', explanation: '主语中心词 effect 为单数，谓语动词须用 remains。' }
      ]
    },
    {
      id: 69,
      section: '主系表结构',
      zh: '网络购物已经成为很多人日常生活中很普通的一部分',
      reference: "Online shopping has become a normal part of people's everyday life.",
      focusPoints: [
        { type: 'tense', note: '“已经成为”使用现在完成时 has become（become 过去分词仍为 become）' },
        { type: 'pos', note: '作定语修饰 life 用形容词 everyday / daily' }
      ],
      acceptableVariants: [
        "Online shopping has become a commonplace aspect of many people's daily lives.",
        'Shopping online has become an ordinary part of everyday life for many people.',
        "E-commerce has become a routine part of most people's daily lives."
      ],
      commonPitfalls: [
        { type: 'tense', wrong: "Online shopping has became a normal part of daily life.", explanation: 'become 的过去分词是 become，不是过去式 became。' },
        { type: 'chinglish', wrong: "Online shopping has become a normal part of many people's every day life.", explanation: '作定语“日常的”应合写为形容词 everyday。' }
      ]
    },
    {
      id: 70,
      section: '主系表结构',
      zh: '在消费社会里，人们不再满足于生活必需品（bare necessities）',
      reference: "In the consumer society, bare necessities are not able to satisfy people's needs",
      focusPoints: [
        { type: 'preposition', note: 'be satisfied with sth（对……感到满足）固定搭配介词 with' },
        { type: 'collocation', note: '“生活必需品”固定表达为 bare necessities / basic necessities' }
      ],
      acceptableVariants: [
        'In consumer society, people are no longer satisfied with just the bare necessities of life.',
        'In a consumerist society, basic necessities no longer satisfy people.',
        'People living in a consumer society are no longer content with mere necessities.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'People are no longer satisfied about bare necessities.', explanation: 'be satisfied 固定搭配介词 with，不用 about 或 of。' },
        { type: 'pos', wrong: 'People are no longer satisfying with bare necessities.', explanation: '描述人的主观感受应用 -ed 形容词 satisfied，而非 satisfying。' }
      ]
    },
    {
      id: 71,
      section: '主系表结构',
      zh: '人们不健康的生活方式是他们倾向于依赖科技的结果',
      reference: "People's unhealthy lifestyle is the result of their tendency to rely heavily on technology",
      focusPoints: [
        { type: 'preposition', note: 'rely/depend on（依赖）与 the result of（……的结果）介词搭配' },
        { type: 'collocation', note: 'tendency to do sth（做某事的倾向）后接不定式' }
      ],
      acceptableVariants: [
        'Unhealthy lifestyles among people are a result of their tendency to rely on technology.',
        'An unhealthy lifestyle often stems from an overreliance on modern technology.',
        "People's unhealthy habits result from their tendency to depend heavily on technology."
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Unhealthy lifestyles result of relying in technology.', explanation: 'rely 搭配 on，动词 result from 表示“由……引起”（名词形式才是 the result of）。' },
        { type: 'spelling', wrong: 'People rely heavily on tecnology.', explanation: 'technology 注意中间拼写为 chn。' }
      ]
    },
    {
      id: 72,
      section: '主系表结构',
      zh: '贫穷是社区犯罪增多的原因',
      reference: 'Poverty is the reason for the crime wave in many communities',
      focusPoints: [
        { type: 'preposition', note: 'the reason for sth 固定搭配介词 for，切勿误用 the reason of' },
        { type: 'collocation', note: '“犯罪增多”可用 the crime wave / the rise in crime / rising crime rates' }
      ],
      acceptableVariants: [
        'Poverty is a contributing factor in the rise in crime in many communities.',
        'Poverty accounts for the growing crime rate in many neighbourhoods.',
        'Poverty is the root cause of increasing crime in local communities.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Poverty is the reason of the crime wave in many communities.', explanation: 'the reason 后必须搭配介词 for，不用 of。' },
        { type: 'chinglish', wrong: 'Poverty is the reason why crime increases because people have no money.', explanation: 'the reason why 后引导原因从句不能再叠用 because。' }
      ]
    },
    {
      id: 73,
      section: '主系表结构',
      zh: '电动汽车的发明是我们为维护环境所做的一部分努力',
      reference: 'The invention of electric vehicles is a part of our effort to sustain the environment',
      focusPoints: [
        { type: 'collocation', note: '“电动汽车”用 electric vehicles / electric cars，“努力去做”用 effort(s) to do sth' },
        { type: 'syntax', note: '主语 The invention 为单数，谓语动词用单数 is' }
      ],
      acceptableVariants: [
        'The invention of electric cars is part of our efforts to preserve the environment.',
        'Developing electric vehicles represents part of our effort to protect the environment.',
        'The creation of electric cars forms part of our commitment to environmental conservation.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'The invention of electric vehicles are part of our efforts.', explanation: '主语中心词是单数 invention，不是 electric vehicles，系动词须用 is。' },
        { type: 'spelling', wrong: 'Electric vehicles help protect the enviroment.', explanation: 'environment 切勿漏拼中间字母 n。' }
      ]
    },
    {
      id: 74,
      section: 'it 作形式主语或者形式宾语的句子',
      zh: '送贵重的礼物（lavish gifts）是中国人的习惯',
      reference: 'It is very common for Chinese people to exchange lavish gifts',
      focusPoints: [
        { type: 'syntax', note: 'It is + adj./n. + (for sb) + to do sth 形式主语句型' },
        { type: 'collocation', note: '“贵重礼物”用 lavish/expensive gifts，“习惯/传统”用 custom / common practice' }
      ],
      acceptableVariants: [
        'It is a Chinese custom to give lavish gifts.',
        'It is customary for Chinese people to present expensive gifts.',
        'Giving lavish gifts is a common tradition in China.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'It is a Chinese custom give lavish gifts.', explanation: 'It 作形式主语时，真正的主语须用不定式 to give。' },
        { type: 'chinglish', wrong: 'Chinese people have a habit to send expensive gifts.', explanation: '社会习俗用 custom / tradition 比个人习惯 habit 更地道，且“送礼物”多用 give/exchange 而非 send。' }
      ]
    },
    {
      id: 75,
      section: 'it 作形式主语或者形式宾语的句子',
      zh: '未来几十年，我们很难保护植物多样性',
      reference: 'We will find it difficult to preserve biodiversity in the coming decades',
      focusPoints: [
        { type: 'syntax', note: 'find it + adj. + to do sth 形式宾语句型，或 It will be difficult to do 形式主语句型' },
        { type: 'tense', note: '时间状语 in the coming decades（未来几十年）搭配一般将来时 will' }
      ],
      acceptableVariants: [
        'In the coming decades, it will be challenging to preserve plant biodiversity.',
        'Over the next few decades, we will find it hard to protect plant diversity.',
        'Preserving plant biodiversity will prove difficult in the decades ahead.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'We will find difficult to preserve plant biodiversity.', explanation: 'find + 宾补 + 不定式结构中不可省略形式宾语 it。' },
        { type: 'pos', wrong: 'We will find it difficulty to preserve biodiversity.', explanation: '形式宾语 it 后作宾补须用形容词 difficult，不可用名词 difficulty。' }
      ]
    },
    {
      id: 76,
      section: 'it 作形式主语或者形式宾语的句子',
      zh: '随着年龄的增长，人们很难和家人、朋友保持联系',
      reference: 'With age, people find it difficult to maintain contact with family and friends',
      focusPoints: [
        { type: 'syntax', note: 'find it difficult to do sth 形式宾语结构，或 It becomes difficult to do 形式主语结构' },
        { type: 'collocation', note: '“保持联系”固定搭配为 maintain contact with / stay in touch with' }
      ],
      acceptableVariants: [
        'As people grow older, it becomes difficult to stay in touch with family and friends.',
        'With age, individuals often struggle to keep in contact with their family and friends.',
        'As people age, they find it harder to maintain close ties with relatives and friends.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'People find it hard to contact with family and friends.', explanation: 'contact 作动词是及物动词，直接接宾语不加 with；作名词才说 maintain contact with。' },
        { type: 'syntax', wrong: 'With age, people find difficult to stay in touch.', explanation: 'find + 宾补 + to do 不可漏掉形式宾语 it。' }
      ]
    },
    {
      id: 77,
      section: 'it 作形式主语或者形式宾语的句子',
      zh: '免费上大学使得家境不好的学生有同等上学的机会',
      reference: 'Free university education makes it possible for students from less well-off backgrounds to have equal access to tertiary education',
      focusPoints: [
        { type: 'syntax', note: 'make it possible for sb to do sth 形式宾语结构' },
        { type: 'preposition', note: 'equal access to（平等获得……的机会）固定搭配介词 to' }
      ],
      acceptableVariants: [
        'Free university education provides equal opportunities for students from disadvantaged backgrounds to attend college.',
        'Tuition-free higher education enables students from low-income families to have equal access to university.',
        'Making university education free allows less privileged students an equal chance to pursue a degree.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Free university education makes possible for poor students to attend college.', explanation: 'make + it + adj. + for sb to do 中不能省略形式宾语 it。' },
        { type: 'article', wrong: 'Free education gives students an university opportunity.', explanation: 'university 以辅音音素 /j/ 开头，前面用 a 而非 an。' }
      ]
    },
    {
      id: 78,
      section: 'it 作形式主语或者形式宾语的句子',
      zh: '很多人觉得有必要赶时髦',
      reference: 'Many people consider it necessary to follow fashion',
      focusPoints: [
        { type: 'syntax', note: 'consider/feel it necessary to do sth 形式宾语句型' },
        { type: 'pos', note: '作宾补用形容词 necessary，不误用名词 necessity' }
      ],
      acceptableVariants: [
        'Many people feel it is necessary to keep up with the latest trends.',
        'Numerous individuals regard it as essential to follow fashion trends.',
        'A large number of people think it is important to stay fashionable.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Many people consider it necessity to follow fashion.', explanation: 'consider it 后作宾语补足语应用形容词 necessary，不用名词 necessity。' },
        { type: 'spelling', wrong: 'Many people think it is neccessary to follow fashion.', explanation: 'necessary 只有一个 c 和两个 s，切勿误拼为 neccessary。' }
      ]
    },
    {
      id: 79,
      section: 'it 作形式主语或者形式宾语的句子',
      zh: '经费削减让很多年轻人很难接受大学教育',
      reference: 'Budget cuts make it difficult for many young people to receive a college education',
      focusPoints: [
        { type: 'syntax', note: 'make it difficult for sb to do sth 形式宾语结构' },
        { type: 'collocation', note: '“经费削减”用 budget cuts / funding cuts，“接受大学教育”用 receive/access/afford a university education' }
      ],
      acceptableVariants: [
        'Budget cuts make it difficult for many young people to afford a college education.',
        'Cuts in funding make it hard for numerous young adults to access higher education.',
        'Reduced public funding prevents many young people from pursuing a university degree.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Budget cuts prevent young people to attend university.', explanation: 'prevent sb from doing sth 固定搭配介词 from，不能接不定式 to do。' },
        { type: 'syntax', wrong: 'Budget cuts make difficult for young people to go to university.', explanation: 'make it difficult for sb to do 必须保留形式宾语 it。' }
      ]
    },
    {
      id: 80,
      section: 'it 作形式主语或者形式宾语的句子',
      zh: '有时候，很难去评估人类行为造成的环境代价',
      reference: 'Sometimes, it is difficult to evaluate the environmental cost of human activities',
      focusPoints: [
        { type: 'syntax', note: 'It is difficult to do sth 形式主语句型' },
        { type: 'collocation', note: '“评估环境代价”用 evaluate/assess the environmental cost(s) of human activities' }
      ],
      acceptableVariants: [
        'Sometimes, it is difficult to assess the environmental costs of human behavior.',
        'It can be hard to measure the ecological toll of human actions.',
        'At times, evaluating the environmental impact of human activities is challenging.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Sometimes, it is difficulty to evaluate the environmental cost.', explanation: 'It is 后作表语须用形容词 difficult，不用名词 difficulty。' },
        { type: 'spelling', wrong: 'It is hard to assess the enviromental cost of human activities.', explanation: 'environmental 注意中间的 n，切勿漏拼。' }
      ]
    },
    {
      id: 81,
      section: 'there be 句型',
      zh: '在大城市有一些贫困的社区',
      reference: 'There are some economically deprived communities in large cities',
      focusPoints: [
        { type: 'syntax', note: 'There are + 复数名词（economically deprived communities）就近主谓一致' },
        { type: 'collocation', note: '“贫困社区”地道表达为 economically deprived / impoverished / low-income communities' }
      ],
      acceptableVariants: [
        'There are some impoverished communities in big cities.',
        'Several disadvantaged neighbourhoods exist in major cities.',
        'There are a number of low-income areas in large metropolitan cities.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'There is several deprived communities in large cities.', explanation: 'there be 句型后接复数名词时必须用 there are。' },
        { type: 'chinglish', wrong: 'In large cities have some poor communities.', explanation: '中文“在某地有……”不能直译为 In ... have ...，应用 There be 句型。' }
      ]
    },
    {
      id: 82,
      section: 'there be 句型',
      zh: '按照能力分班和学生的成绩没有明显的联系',
      reference: 'There is no clear link between grouping students by ability and their levels of attainment',
      focusPoints: [
        { type: 'number', note: 'attainment 表示“学业成绩/成就”时通常不可数，不加复数 -s' },
        { type: 'collocation', note: 'There is no clear link/correlation between A and B' }
      ],
      acceptableVariants: [
        "There is no clear correlation between ability-based grouping and students' grades.",
        "There is no obvious connection between streaming students by ability and their academic performance.",
        "Grouping pupils by ability shows no direct link with their academic achievement."
      ],
      commonPitfalls: [
        { type: 'number', wrong: 'There is no clear link between ability grouping and levels of attainments.', explanation: 'attainment 指学业水平时不可数，不加复数 -s。' },
        { type: 'preposition', wrong: 'There is no clear link among ability grouping and grades.', explanation: '两者之间的联系固定搭配介词 between ... and ...，不用 among。' }
      ]
    },
    {
      id: 83,
      section: '并列句',
      zh: '使用多媒体可以提升学生的注意力，让他们对课程保持兴趣',
      reference: "Using multimedia tools can improve students' concentration and keep them interested",
      focusPoints: [
        { type: 'pos', note: '描述人的感受用 -ed 形容词 interested（keep them interested in），不误用 interesting' },
        { type: 'syntax', note: '复数名词所有格 students\' 只加撇号，不加 \'s' }
      ],
      acceptableVariants: [
        "Using multimedia can enhance students' attention and keep them interested in the course.",
        'Incorporating multimedia tools helps sharpen student focus and maintain their engagement in lessons.',
        "Multimedia resources can boost learners' concentration and keep them motivated during class."
      ],
      commonPitfalls: [
        { type: 'pos', wrong: "Multimedia tools can keep students interesting in the course.", explanation: '表示学生“感到有兴趣”须用 interested，interesting 用于修饰事物。' },
        { type: 'syntax', wrong: "Using multimedia can improve students's concentration.", explanation: '以 -s 结尾的复数名词所有格直接加撇号（students\'）。' }
      ]
    },
    {
      id: 84,
      section: '并列句',
      zh: '名人的成就鼓励年轻人努力学习，坚韧不拔',
      reference: 'The achievement of celebrities can motivate young people to study hard and show perseverance',
      focusPoints: [
        { type: 'syntax', note: 'motivate/encourage sb to do A and (to) do B 并列不定式结构' },
        { type: 'pos', note: '区分名词 perseverance（毅力，搭配 show perseverance）与动词 persevere（坚持不懈）' }
      ],
      acceptableVariants: [
        'The achievements of celebrities inspire young people to study hard and persevere.',
        'Celebrity success stories can encourage young people to work hard and remain persistent.',
        'The accomplishments of public figures motivate youths to study diligently and never give up.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Celebrities motivate young people to study hardly and perseverance.', explanation: '“努力学习”用 study hard；and 后需接动词 persevere 或 show perseverance 保持词性平行。' },
        { type: 'syntax', wrong: 'The achievements of celebrities motivates young people to study hard.', explanation: '复数主语 The achievements 应搭配原形 motivate（或加情态动词 can）。' }
      ]
    },
    {
      id: 85,
      section: '并列句',
      zh: '在发展中国家开设新的分公司可以降低生产成本，产生巨大的利润',
      reference: 'Opening new branches in developing countries can reduce the cost of production and generate huge profits',
      focusPoints: [
        { type: 'article', note: 'in developing countries 泛指发展中国家，前面不加定冠词 the' },
        { type: 'syntax', note: '动名词短语作主语 + 并列动词短语 reduce ... and generate ...' }
      ],
      acceptableVariants: [
        'Opening new branches in developing countries can reduce production costs and generate significant profits.',
        'Establishing subsidiaries in developing nations lowers manufacturing costs and yields substantial profits.',
        'Setting up new offices in emerging economies can cut production expenses and bring in considerable revenue.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'Opening branches in the developing countries can reduce costs.', explanation: '泛指发展中国家说 in developing countries，不加 the。' },
        { type: 'syntax', wrong: 'Open new branches in developing countries can reduce costs.', explanation: '动词原形不能作主语，须用动名词 Opening。' }
      ]
    },
    {
      id: 86,
      section: '并列句',
      zh: '生活方式的轻微变化能够产生巨大的不同，并且可以减少我们的日常活动对环境的影响',
      reference: 'Small lifestyle changes can make a huge difference and reduce the environmental impact of our daily activities',
      focusPoints: [
        { type: 'collocation', note: 'make a huge difference（产生巨大不同）与 reduce the environmental impact of ...（减少对环境的影响）' },
        { type: 'article', note: 'make a difference 不可遗漏不定冠词 a' }
      ],
      acceptableVariants: [
        'Slight changes in lifestyle can make a huge difference and reduce the impact of our daily activities on the environment.',
        'Minor adjustments to our daily habits can make a significant difference and minimise our ecological footprint.',
        'Modest lifestyle changes can have a major impact and curb the environmental toll of everyday activities.'
      ],
      commonPitfalls: [
        { type: 'article', wrong: 'Small lifestyle changes can make huge difference.', explanation: 'make a difference 是固定搭配，不能省去冠词 a。' },
        { type: 'preposition', wrong: 'This reduces the impact of daily activities to the environment.', explanation: 'impact 后接影响对象固定搭配介词 on，不用 to。' }
      ]
    },
    {
      id: 87,
      section: '状语从句',
      zh: '因为没有实习机会，对学生来说提升工作技能是很难的',
      reference: 'It is difficult for students to improve practical skills if schools do not provide work placements',
      focusPoints: [
        { type: 'syntax', note: '复数名词 schools 与助动词 do 主谓一致；或用 Without + 名词短语替换条件状语从句' },
        { type: 'collocation', note: '“实习机会”英式常用 work placements，美式常用 internship opportunities' }
      ],
      acceptableVariants: [
        'Without internship opportunities, it is difficult for students to enhance their job skills.',
        'Students find it hard to develop workplace skills when they lack internship opportunities.',
        'If students have no access to work placements, it is challenging for them to improve their practical skills.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'It is difficult for students if school do not provide work placements.', explanation: '泛指学校用复数 schools 才能与 do not 一致。' },
        { type: 'chinglish', wrong: 'Because there are no internships, so students cannot improve skills.', explanation: 'because 与 so 不能同时连用。' }
      ]
    },
    {
      id: 88,
      section: '状语从句',
      zh: '即使获得了文凭，大学生也没办法赚到很多钱',
      reference: 'University students cannot make a decent living even though they have gained qualifications',
      focusPoints: [
        { type: 'chinglish', note: 'even though / although 引导让步状语从句时，主句绝不能再加 but' },
        { type: 'collocation', note: '“赚到很多钱/体面收入”用 make a decent living / earn a high salary / earn a substantial income' }
      ],
      acceptableVariants: [
        'Even with a diploma, college students may not be able to earn a high income.',
        'Even though university students have obtained degrees, they often struggle to earn a decent salary.',
        'Despite holding academic qualifications, many graduates cannot make much money.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Even though they have gained qualifications, but students cannot earn much money.', explanation: 'even though / although 不能与 but 同时使用，保留一个即可。' },
        { type: 'preposition', wrong: 'Despite of holding a degree, graduates struggle to earn well.', explanation: 'despite 后直接接名词或动名词，不加 of（in spite of 才加 of）。' }
      ]
    },
    {
      id: 89,
      section: '状语从句',
      zh: '因为激烈的竞争和技术的迅速发展，现在经营一家公司是一个艰巨的任务',
      reference: "Running an organization in today's world can be a daunting task because competition is stiff and technology is developing rapidly",
      focusPoints: [
        { type: 'collocation', note: '“激烈竞争”用 stiff/fierce/intense competition，“艰巨任务”用 a daunting/challenging task' },
        { type: 'syntax', note: 'because 接完整从句 vs. because of / due to 接名词短语' }
      ],
      acceptableVariants: [
        'Running a company is a daunting task today because of fierce competition and rapid technological progress.',
        'Managing a business nowadays is extremely challenging due to intense competition and fast technological advancement.',
        'With stiff competition and rapid technological change, operating a firm today is a formidable task.'
      ],
      commonPitfalls: [
        { type: 'spelling', wrong: 'Running a bussiness today is a daunting task.', explanation: 'business 只有一个 s 在中间，切勿误拼为 bussiness。' },
        { type: 'syntax', wrong: 'Run a company today is a daunting task.', explanation: '动词原形不能作主语，须改为动名词 Running。' }
      ]
    },
    {
      id: 90,
      section: '名词性从句',
      zh: '事实是，因为机械化的原因，一些工作已经被砍掉',
      reference: 'The fact is that some jobs have been made redundant because of mechanization',
      focusPoints: [
        { type: 'syntax', note: 'The fact is that + 表语从句，搭配现在完成时被动语态 have been made redundant / have been eliminated' },
        { type: 'collocation', note: '“被砍掉/裁撤”地道表达为 be made redundant / be eliminated / be replaced' }
      ],
      acceptableVariants: [
        'The fact is that some jobs have been eliminated due to mechanization.',
        'It is a fact that certain positions have been cut as a result of mechanisation.',
        'The reality is that automation and mechanization have rendered some jobs redundant.'
      ],
      commonPitfalls: [
        { type: 'tense', wrong: 'The fact is that some jobs have been make redundant.', explanation: '完成时被动语态 have been 后须接过去分词 made。' },
        { type: 'chinglish', wrong: 'The fact is that because of mechanization, so some jobs are cut.', explanation: 'because of 不能与 so 连用。' }
      ]
    },
    {
      id: 91,
      section: '名词性从句',
      zh: '现在很多人选择变得环保并减少能源的使用，事实确实如此',
      reference: 'It is true that many people today have chosen to go green and cut down on the use of energy',
      focusPoints: [
        { type: 'syntax', note: 'It is true that + 主语从句；have chosen to do A and (to) do B 并列结构' },
        { type: 'collocation', note: '“减少使用”用 cut down on 或 reduce，切勿两者叠用造成语义重复' }
      ],
      acceptableVariants: [
        'It is true that many people are now choosing to be environmentally friendly and reduce their energy consumption.',
        'Admittedly, numerous people today opt to adopt greener habits and conserve energy.',
        'It is undeniable that many individuals have chosen to live more sustainably and cut down on energy use.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'Many people have chosen to reduce cut down on energy use.', explanation: 'reduce 与 cut down on 语义重复，保留其一即可。' },
        { type: 'tense', wrong: 'Many people have chose to go green.', explanation: '现在完成时 have 后须接过去分词 chosen，而非过去式 chose。' }
      ]
    },
    {
      id: 92,
      section: '名词性从句',
      zh: '判刑会对年轻人产生伤害，因为犯罪记录会给他们的职业生涯留下阴影',
      reference: 'A prison sentence can be damaging to young people due to the fact that the criminal record can cast a long shadow on their career',
      focusPoints: [
        { type: 'syntax', note: 'due to the fact that + 同位语从句（或用 because / as 引导原因状语从句）' },
        { type: 'collocation', note: '“留下阴影”地道表达为 cast a long shadow on/over ...，“判刑”用 a prison sentence / a criminal conviction' }
      ],
      acceptableVariants: [
        'A criminal conviction can harm a young person, as the criminal record may follow them throughout their career.',
        'Imprisonment can be harmful to young offenders because a criminal record may cast a shadow over their future careers.',
        'Sentencing young people to prison can damage their prospects, since a criminal record often undermines their career development.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'A prison sentence can be harmful for young people.', explanation: 'harmful / damaging 表示“对……有害”固定搭配介词 to，不用 for。' },
        { type: 'syntax', wrong: 'A prison sentence harms youth due to a criminal record affects their career.', explanation: 'due to 是介词短语，后接从句须补上 the fact that，或改用 because。' }
      ]
    },
    {
      id: 93,
      section: '名词性从句',
      zh: '我相信快餐广告和普遍肥胖有直接关系',
      reference: 'I believe that there is a direct link between fast food advertisements and rising levels of obesity',
      focusPoints: [
        { type: 'syntax', note: 'I believe that + 宾语从句，内嵌 there is a direct link between A and B' },
        { type: 'collocation', note: '“直接关系”用 a direct link/relationship/correlation between ... and ...' }
      ],
      acceptableVariants: [
        'I believe that there is a direct relationship between fast food advertising and obesity.',
        'I am convinced that fast food commercials are directly linked to widespread obesity.',
        'In my view, there is a clear connection between fast food marketing and rising obesity rates.'
      ],
      commonPitfalls: [
        { type: 'chinglish', wrong: 'In my opinion, I believe there is a direct link.', explanation: 'In my opinion 与 I believe 语义重复，保留一个即可。' },
        { type: 'spelling', wrong: 'I beleive that fast food ads cause obesity.', explanation: 'believe 拼写为 b-e-l-i-e-v-e（i 在 e 前）。' }
      ]
    },
    {
      id: 94,
      section: '定语从句',
      zh: '将政府的资金用于污染清理工作可以创造一个舒适的环境',
      reference: 'Government funds can be used for clean-up operations, which can help create a pleasant environment',
      focusPoints: [
        { type: 'syntax', note: '非限制性定语从句 , which 指代前文整件事，逗号不可省略' },
        { type: 'number', note: 'operation 为可数名词，泛指清理行动应用复数 operations' }
      ],
      acceptableVariants: [
        'Directing government funding towards pollution cleanup efforts can create a more livable environment.',
        'Public funds can be allocated to pollution clean-up projects, which helps create a pleasant living environment.',
        'Using government money to clean up pollution can produce a cleaner and more comfortable environment.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Government funds can be used for clean-up operation which helps create a pleasant environment.', explanation: 'operation 可数需用复数，且指代前句结果的非限制性定语从句前须加逗号。' },
        { type: 'preposition', wrong: 'Government funds should be spent in clean-up operations.', explanation: 'spend money on sth 固定搭配介词 on，或用 be used for。' }
      ]
    },
    {
      id: 95,
      section: '定语从句',
      zh: '有些广告鼓励消费者买一些自己不需要的东西，应该对其加强管制',
      reference: 'It is necessary to put/impose restrictions on those advertisements which encourage people to buy more than they need',
      focusPoints: [
        { type: 'syntax', note: '定语从句 which/that encourage consumers to buy ... 修饰 advertisements' },
        { type: 'collocation', note: '“加强管制”用 impose restrictions on / regulate strictly / be subject to stricter regulation' }
      ],
      acceptableVariants: [
        'Some advertisements, which encourage consumers to buy things they do not need, should be subject to stricter regulation.',
        'Stricter regulations should be imposed on advertisements that persuade people to buy unnecessary items.',
        'Authorities should tightly regulate commercials that encourage consumers to purchase goods they do not need.'
      ],
      commonPitfalls: [
        { type: 'syntax', wrong: 'Advertisements which encourages consumers to buy unnecessary things should be banned.', explanation: '先行词 advertisements 为复数，定语从句谓语动词须用复数 encourage。' },
        { type: 'preposition', wrong: 'It is necessary to impose restrictions for misleading advertisements.', explanation: 'impose/put restrictions 固定搭配介词 on，不用 for。' }
      ]
    },
    {
      id: 96,
      section: '定语从句',
      zh: '植树造林有助于提高空气质量，从而降低一些疾病的风险，比如呼吸道疾病',
      reference: 'Afforestation can help to improve air quality, which can reduce the risk of suffering health problems such as respiratory diseases',
      focusPoints: [
        { type: 'syntax', note: '非限制性定语从句 , which 或分词短语 , thereby reducing ... 表达自然结果' },
        { type: 'collocation', note: '“植树造林”用 afforestation / planting trees，“呼吸道疾病”用 respiratory diseases/illnesses' }
      ],
      acceptableVariants: [
        'Afforestation helps improve air quality, thereby reducing the risk of certain diseases, such as respiratory illnesses.',
        'Planting trees can improve air quality, which lowers the risk of health problems like respiratory diseases.',
        'Reforestation contributes to cleaner air, thereby decreasing the incidence of respiratory illnesses.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'Afforestation helps reduce the risk of suffering of respiratory diseases.', explanation: 'suffer from 表示遭受疾病（suffer health problems 亦可），不用 suffer of。' },
        { type: 'chinglish', wrong: 'Planting trees improves air quality, it reduces respiratory diseases.', explanation: '逗号不能直接连接两个完整句子，应改用 , which 或 , thereby reducing。' }
      ]
    },
    {
      id: 97,
      section: '定语从句',
      zh: '政府应该控制这些夸张报道社会问题的新闻',
      reference: 'Authorities should censor those news reports which give an exaggerated account of some social problems',
      focusPoints: [
        { type: 'number', note: 'news 为不可数名词，泛指新闻作单数（the news that exaggerates）；具体报道可用复数 news reports' },
        { type: 'syntax', note: '定语从句 which/that 修饰 news reports 或 the news，注意从句主谓一致' }
      ],
      acceptableVariants: [
        'The government should control the news that exaggerates social issues.',
        'Governments ought to regulate news reports that sensationalise social problems.',
        'Authorities should restrict media coverage that gives an exaggerated account of societal issues.'
      ],
      commonPitfalls: [
        { type: 'number', wrong: 'The news are exaggerating social problems.', explanation: 'news 是不可数名词，谓语动词必须用单数 is。' },
        { type: 'collocation', wrong: 'The government should control those news which exaggerate problems.', explanation: 'news 不可数，不能直接与 those 连用，须改为 those news reports。' }
      ]
    },
    {
      id: 98,
      section: '定语从句',
      zh: '这就是如今的文员经常有健康问题的原因',
      reference: 'This is the reason why clerical workers today often suffer from health problems',
      focusPoints: [
        { type: 'preposition', note: 'suffer from + 疾病/健康问题 固定搭配介词 from' },
        { type: 'syntax', note: 'This is the reason why / This is why 引导定语/表语从句，“这就是”用 This 而非 It' }
      ],
      acceptableVariants: [
        'This is why clerical workers often experience health issues nowadays.',
        'This explains why office workers today frequently suffer from health problems.',
        'That is the reason why administrative staff often face health issues these days.'
      ],
      commonPitfalls: [
        { type: 'preposition', wrong: 'This is why clerical workers often suffer health problems.', explanation: '表示“遭受疾病/健康问题困扰”习惯搭配介词 from（suffer from）。' },
        { type: 'chinglish', wrong: 'This is the reason because clerical workers sit too long.', explanation: 'the reason 后接定语从句用 why 或 that，不接 because。' }
      ]
    },
    {
      id: 99,
      section: '定语从句',
      zh: '许多员工愿意去那些可以获得晋升机会的公司里工作',
      reference: 'Many employees are willing to work for companies where they have opportunities for promotion',
      focusPoints: [
        { type: 'pos', note: '“晋升机会”用 opportunities for promotion / promotion opportunities，不误用表“促销的” promotional' },
        { type: 'syntax', note: '关系副词 where 引导定语从句修饰地点/机构先行词 companies' }
      ],
      acceptableVariants: [
        'Many employees are willing to work in companies where they can get opportunities for promotion.',
        'Numerous workers prefer to join firms where there are clear prospects for career advancement.',
        'Many staff members are eager to work for organisations that offer promotion opportunities.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'Employees want to work for companies with promotional opportunities.', explanation: 'promotional 意为“促销的/宣传的”，“晋升机会”应为 promotion opportunities / opportunities for promotion。' },
        { type: 'syntax', wrong: 'Employees like companies where offer promotion opportunities.', explanation: '从句缺少主语时须用关系代词 that / which，不能用关系副词 where。' }
      ]
    },
    {
      id: 100,
      section: '定语从句',
      zh: '许多年轻人选择在说英语的国家学习，在那里，他们可以在世界著名的大学学习',
      reference: 'Many young people have chosen to study in English-speaking countries, where they can study at some world-famous universities',
      focusPoints: [
        { type: 'syntax', note: '非限制性定语从句 , where 承接先行词 English-speaking countries' },
        { type: 'pos', note: '复合形容词 English-speaking 与 world-famous 作前置定语时需加连字符' }
      ],
      acceptableVariants: [
        'Many young people choose to study in English-speaking countries where they can attend world-renowned universities.',
        'Numerous young adults opt to study in English-speaking nations, where they have the chance to attend prestigious universities.',
        'A large number of youths choose to pursue degrees in English-speaking countries, where they can study at leading universities.'
      ],
      commonPitfalls: [
        { type: 'pos', wrong: 'They can study at some world famous universities.', explanation: 'world-famous 作前置定语修饰名词时应加连字符。' },
        { type: 'chinglish', wrong: 'Many young people study in English-speaking countries, there they can attend famous universities.', explanation: '逗号不能直接连接两个句子，应把 there 改为关系副词 where 引导定语从句。' }
      ]
    }
  ]

  return Object.freeze({
    version: '1.0.0',
    count: items.length,
    items
  })
})
