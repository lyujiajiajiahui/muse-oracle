import type { TarotCard } from '@/types'

export const tarotDeck: TarotCard[] = [
  {
    id: 0,
    name: 'The Fool',
    nameCN: '愚人',
    roman: '0',
    keywords: {
      upright: ['新开始', '纯真', '冒险', '自由', '潜力'],
      reversed: ['鲁莽', '疏忽', '不切实际', '停滞', '盲目']
    },
    meaning: {
      upright: '愚人象征着全新的旅程与无限可能。你正站在悬崖边缘，准备踏入未知。这是拥抱天真、放下恐惧的时刻。信任你的直觉，即使前路未卜。',
      reversed: '逆位的愚人警告你不要轻率行事。可能在逃避责任，或是对风险视而不见。需要脚踏实地，在追求自由的同时保持清醒的判断。'
    },
    description: '一个旅人站在悬崖边，手持白玫瑰，背着简单的行囊，望向天空。身旁的小狗提醒他注意脚下的危险。',
    element: '风',
    planet: '天王星',
    symbol: 'circle-cross'
  },
  {
    id: 1,
    name: 'The Magician',
    nameCN: '魔术师',
    roman: 'I',
    keywords: {
      upright: ['创造力', '意志力', '显化', '专注', '行动'],
      reversed: ['欺骗', '操控', '力量滥用', '错失良机', '缺乏方向']
    },
    meaning: {
      upright: '魔术师代表你拥有实现目标所需的一切资源。四元素的象征物摆在桌上，暗示着显化的力量。现在是将想法付诸行动的最佳时机。',
      reversed: '逆位的魔术师暗示力量的误用或资源的浪费。可能存在自欺或操纵他人的倾向。重新审视你的动机和方法。'
    },
    description: '一位身着白衣的魔术师站在桌前，一手指向天空，一手指向大地。桌上摆放着圣杯、宝剑、权杖与星币。',
    element: '风',
    planet: '水星',
    symbol: 'lemniscate'
  },
  {
    id: 2,
    name: 'The High Priestess',
    nameCN: '女祭司',
    roman: 'II',
    keywords: {
      upright: ['直觉', '潜意识', '智慧', '神秘', '内在声音'],
      reversed: ['孤立', '表面化', '压抑直觉', '秘密暴露', '拒绝倾听']
    },
    meaning: {
      upright: '女祭司邀请你向内探索，倾听潜意识的低语。她坐在知识与神秘的门槛上，暗示着你已具备所有答案，只需安静等待它们浮现。',
      reversed: '逆位意味着你与内在智慧失去了连接。可能过度依赖外在信息，或压抑了真实的感受。需要创造独处与反思的空间。'
    },
    description: '女祭司端坐于两根黑白柱子之间，手持卷轴，身前帷幕上绣着石榴与棕榈。月光笼罩着她宁静的面容。',
    element: '水',
    planet: '月亮',
    symbol: 'crescent-moon'
  },
  {
    id: 3,
    name: 'The Empress',
    nameCN: '皇后',
    roman: 'III',
    keywords: {
      upright: ['丰饶', '母性', '创造力', '自然', '感官愉悦'],
      reversed: ['贫瘠', '依赖', '创造力阻塞', '过度放纵', '忽视自我']
    },
    meaning: {
      upright: '皇后代表丰盛、滋养与创造力的盛开。她提醒你关注身体的需求、欣赏自然之美，并允许自己在创作与关系中流露温柔。',
      reversed: '逆位暗示对丰饶的恐惧或对享用的罪恶感。可能过度付出而忽略自我滋养，或是陷入了物质与感官的沉溺。'
    },
    description: '皇后慵懒地坐在丰收的麦田中，手持权杖，头戴星冠。周围环绕着茂盛的植被与潺潺的溪流。',
    element: '土',
    planet: '金星',
    symbol: 'venus'
  },
  {
    id: 4,
    name: 'The Emperor',
    nameCN: '皇帝',
    roman: 'IV',
    keywords: {
      upright: ['权威', '结构', '秩序', '父性', '掌控'],
      reversed: ['专制', '僵化', '失控', '父权阴影', '缺乏纪律']
    },
    meaning: {
      upright: '皇帝象征秩序、稳定与成熟的领导力。他提醒你建立清晰的边界与结构，以理性的力量驾驭混乱，为自己的人生负起全责。',
      reversed: '逆位指向权威的扭曲——或是专横的控制，或是对规则的盲目服从。需要区分健康的结构与僵化的枷锁。'
    },
    description: '皇帝端坐在石制王座上，身披铠甲，手持权杖与金球。背后是荒芜却庄严的山脉，象征稳固与不朽。',
    element: '火',
    planet: '火星',
    symbol: 'ram-horns'
  },
  {
    id: 5,
    name: 'The Hierophant',
    nameCN: '教皇',
    roman: 'V',
    keywords: {
      upright: ['传统', '信仰', '教育', '精神指引', '群体归属'],
      reversed: ['反叛', '非正统', '教条主义', '个人信仰', '打破规则']
    },
    meaning: {
      upright: '教皇代表传统智慧与社会结构。它邀请你尊重已建立的体系，从导师或集体经验中学习，同时保持精神的虔诚。',
      reversed: '逆位鼓励你质疑既定的教条。可能是时候走自己的路，发展个人化的信仰体系，而非盲目追随外在权威。'
    },
    description: '教皇坐在两根柱子间的宝座上，手持三重权杖，两位信徒跪于身前。他身后挂着绣有五芒星的帷幕。',
    element: '土',
    planet: '木星',
    symbol: 'triple-crown'
  },
  {
    id: 6,
    name: 'The Lovers',
    nameCN: '恋人',
    roman: 'VI',
    keywords: {
      upright: ['爱情', '选择', '和谐', '价值观', '结合'],
      reversed: ['不和谐', '错误选择', '失衡', '自我分裂', '诱惑']
    },
    meaning: {
      upright: '恋人牌关乎深刻的连接与重大的抉择。它不只是浪漫爱情，更是关于价值观的整合——在关系中找到完整的自我。',
      reversed: '逆位暗示关系中的失衡，或是内心价值的冲突。可能为了迎合他人而背叛了自己，需要在爱中重新找回独立性。'
    },
    description: '亚当与夏娃站在伊甸园中，天使拉斐尔在上方祝福。知识之树与生命之树分立两侧，蛇缠绕于知识之树上。',
    element: '风',
    planet: '水星',
    symbol: 'six-pointed-star'
  },
  {
    id: 7,
    name: 'The Chariot',
    nameCN: '战车',
    roman: 'VII',
    keywords: {
      upright: ['意志力', '决心', '胜利', '控制', '前进'],
      reversed: ['失控', '侵略性', '缺乏方向', '挫败', '内耗']
    },
    meaning: {
      upright: '战车代表通过意志与专注力战胜对立力量的胜利。黑白狮身人面兽象征内在冲突，唯有坚定的目标能将它们统一前行。',
      reversed: '逆位警告失控的冲劲。可能在用蛮力推动事情，忽略了内在矛盾。停下来审视方向，而非盲目加速。'
    },
    description: '战士站在战车上，头顶八角星，手持无缰之绳。车前是黑白两色的狮身人面兽，背景是星空与城墙。',
    element: '水',
    planet: '月亮',
    symbol: 'star-crown'
  },
  {
    id: 8,
    name: 'Strength',
    nameCN: '力量',
    roman: 'VIII',
    keywords: {
      upright: ['勇气', '耐心', '内在力量', ' compassion', '自控'],
      reversed: ['软弱', '怀疑', '焦躁', '压抑', '失控的情绪']
    },
    meaning: {
      upright: '力量不是强权，而是以柔克刚的智慧。女子温柔地合上狮子的嘴，象征着用爱而非暴力驯服本能。你的内在力量远比想象中强大。',
      reversed: '逆位暗示你正在用错误的方式处理内在的野兽。或是过度压抑本能，或是被情绪所奴役。需要找到力量与温柔的平衡。'
    },
    description: '一位女子身着白衣，头戴花环，轻柔而合上狮子的嘴。狮子舔舐着她的手，上方悬浮着象征无限的符号。',
    element: '火',
    planet: '太阳',
    symbol: 'lemniscate'
  },
  {
    id: 9,
    name: 'The Hermit',
    nameCN: '隐者',
    roman: 'IX',
    keywords: {
      upright: ['独处', '内省', '智慧', '指引', '寻找真理'],
      reversed: ['孤独', '隔绝', '迷失', '拒绝帮助', '退缩']
    },
    meaning: {
      upright: '隐者高举手中的灯，独自站在山顶。这是退隐与内省的时刻，远离喧嚣以聆听内在的声音。智慧往往在寂静中诞生。',
      reversed: '逆位警告不要陷入过度的孤立。可能是在逃避世界，或是因恐惧而拒绝他人的光。需要区分健康的独处与有害的隔绝。'
    },
    description: '一位白须老者身披灰袍，手持六芒星灯笼，站在冰雪覆盖的山巅。灯笼中的光芒是唯一的光源。',
    element: '土',
    planet: '水星',
    symbol: 'lantern-star'
  },
  {
    id: 10,
    name: 'Wheel of Fortune',
    nameCN: '命运之轮',
    roman: 'X',
    keywords: {
      upright: ['命运', '转折点', '周期', '机遇', '业力'],
      reversed: ['厄运', '阻力', '停滞', '抗拒改变', '错失良机']
    },
    meaning: {
      upright: '命运之轮转动，象征着生命的周期与不可抗拒的改变。好运与厄运都是暂时的，唯有接纳变化、顺势而为，才能在轮转中找到中心。',
      reversed: '逆位暗示对改变的抗拒，或是困在不利的循环中。可能感到被命运戏弄。需要审视自己的行为模式，打破重复的业力。'
    },
    description: '巨大的轮盘悬浮于云端，轮上刻着神秘的字母。角落中蹲坐着代表四福音书作者的生物——天使、鹰、牛与狮。',
    element: '火',
    planet: '木星',
    symbol: 'wheel-spokes'
  },
  {
    id: 11,
    name: 'Justice',
    nameCN: '正义',
    roman: 'XI',
    keywords: {
      upright: ['公正', '因果', '责任', '真理', '平衡'],
      reversed: ['不公', '逃避责任', '偏颇', '不诚实', '失衡']
    },
    meaning: {
      upright: '正义女神手持天平与宝剑，蒙着双眼。她提醒你每一个选择都有相应的后果，唯有诚实面对自己，才能达成真正的平衡。',
      reversed: '逆位暗示不公或对自身行为的否认。可能在逃避责任，或是对自己不够诚实。需要直面真相，即使它令人不适。'
    },
    description: '正义女神端坐于两柱之间的宝座，左手持天平，右手持宝剑，双眼被白布蒙住。帷幕后的柱子象征心智的平衡。',
    element: '风',
    planet: '金星',
    symbol: 'balanced-scales'
  },
  {
    id: 12,
    name: 'The Hanged Man',
    nameCN: '倒吊人',
    roman: 'XII',
    keywords: {
      upright: ['牺牲', '新视角', '放手', '等待', '顿悟'],
      reversed: ['抗拒', '停滞', '无意义的牺牲', '固执', '逃避']
    },
    meaning: {
      upright: '倒吊人自愿悬挂于树上，从颠倒的视角看世界。这是一段暂停与反思的时期，唯有放下控制、接纳等待，才能迎来顿悟的曙光。',
      reversed: '逆位暗示你不愿放手，在无意义的挣扎中消耗自己。可能需要审视：你的坚持是智慧还是固执？牺牲是否值得？'
    },
    description: '一名男子单脚倒吊于生命之树上，双手反剪于背后。他的面容却异常平静，头后环绕着金色的光环。',
    element: '水',
    planet: '海王星',
    symbol: 'tree-of-life'
  },
  {
    id: 13,
    name: 'Death',
    nameCN: '死神',
    roman: 'XIII',
    keywords: {
      upright: ['结束', '转化', '重生', '释放', '必然的改变'],
      reversed: ['抗拒结束', '停滞', '恐惧改变', '残留的过去', '拖延']
    },
    meaning: {
      upright: '死神不是终结，而是转化的信使。他骑着白马而来，为旧事物画上句点，以便新生命得以萌芽。拥抱结束，才能迎来重生。',
      reversed: '逆位暗示对结束的抗拒。你可能紧抓着已死的事物不放，阻碍了新能量的流入。放手虽痛，却是成长的必经之路。'
    },
    description: '身披黑甲的骷髅骑士骑着白马，手中高举绘有玫瑰的旗帜。国王、主教、女子与孩童跪倒在马蹄前，无人能逃避死亡。',
    element: '水',
    planet: '冥王星',
    symbol: 'white-rose'
  },
  {
    id: 14,
    name: 'Temperance',
    nameCN: '节制',
    roman: 'XIV',
    keywords: {
      upright: ['平衡', '调和', '耐心', '中庸', '炼金'],
      reversed: ['极端', '失衡', '过度', '焦躁', '缺乏调和']
    },
    meaning: {
      upright: '节制天使将杯中的水来回倾注，象征着对立面的融合与炼金般的转化。她提醒你找到中间道路，在看似矛盾的力量中创造和谐。',
      reversed: '逆位暗示失衡与极端。可能在两种状态间摇摆，或是试图强行融合尚未准备好整合的部分。耐心是关键。'
    },
    description: '天使立于水边，一脚在陆地，一脚在水中。双手各持金杯，将水在杯间来回倾倒。身后是升起太阳与鸢尾花之路。',
    element: '火',
    planet: '木星',
    symbol: 'flowing-cups'
  },
  {
    id: 15,
    name: 'The Devil',
    nameCN: '恶魔',
    roman: 'XV',
    keywords: {
      upright: ['束缚', '欲望', '物质主义', '上瘾', '阴影'],
      reversed: ['解放', '挣脱枷锁', '直面阴影', '觉知', '改变']
    },
    meaning: {
      upright: '恶魔象征着自我设限的枷锁。锁链是松的——你可以随时离开，但恐惧与欲望让你停留。看清幻象，才能重获自由。',
      reversed: '逆位暗示觉醒的开始。你开始意识到束缚的本质，并有力量挣脱它。阴影被照亮，转化的契机已经到来。'
    },
    description: '恶魔端坐于祭坛上，头顶倒五芒星，手持火把。一男一女被锁链束缚在祭坛前，但他们颈上的锁链是松的。',
    element: '土',
    planet: '土星',
    symbol: 'inverted-pentagram'
  },
  {
    id: 16,
    name: 'The Tower',
    nameCN: '塔',
    roman: 'XVI',
    keywords: {
      upright: ['突变', '崩塌', '觉醒', '解放', '真相'],
      reversed: ['灾难的延迟', '内在的崩塌', '抗拒觉醒', '逃避真相', '渐进的改变']
    },
    meaning: {
      upright: '雷电击中高塔，虚假的建构轰然倒塌。这是剧烈的觉醒时刻——虽然痛苦，却扫清了建立在谎言之上的结构，为真实的重建腾出空间。',
      reversed: '逆位暗示你可能在抗拒不可避免的改变。内在的崩塌正在发生，但外在表象仍未破裂。与其等待灾难，不如主动拆除旧建筑。'
    },
    description: '高塔被闪电击中，火焰从窗口喷涌而出。皇冠从塔顶坠落，两个人影从塔中跃出，坠入下方的深渊。',
    element: '火',
    planet: '火星',
    symbol: 'lightning-tower'
  },
  {
    id: 17,
    name: 'The Star',
    nameCN: '星星',
    roman: 'XVII',
    keywords: {
      upright: ['希望', '灵感', '宁静', '信心', '宇宙指引'],
      reversed: ['绝望', '缺乏信心', '灵感枯竭', '迷失', '拒绝希望']
    },
    meaning: {
      upright: '星星在塔的风暴之后出现，带来希望与治愈。裸身的女子将圣水倾倒入池与大地，象征与宇宙能量的重新连接。相信，并心怀希望。',
      reversed: '逆位暗示信心的动摇。可能在塔的冲击后感到迷失，暂时看不到光。这是修复内在创伤的时刻，希望需要被重新培育。'
    },
    description: '裸身女子单膝跪于池边，将水倾倒入池中与大地。头顶是巨大的八角星，周围环绕着七颗小星。一只脚在水中，一只在陆地。',
    element: '风',
    planet: '天王星',
    symbol: 'eight-pointed-star'
  },
  {
    id: 18,
    name: 'The Moon',
    nameCN: '月亮',
    roman: 'XVIII',
    keywords: {
      upright: ['幻觉', '恐惧', '潜意识', '直觉', '未知的旅程'],
      reversed: ['恐惧消散', '真相浮现', '混乱的结束', '释放焦虑', '清晰的梦境']
    },
    meaning: {
      upright: '月亮照亮潜意识的深处，将隐藏的事物投影为阴影与幻象。两只狗对着月亮嚎叫，龙虾从水中爬出——这是面对内在恐惧的旅程。',
      reversed: '逆位暗示迷雾开始散去，真相逐渐清晰。曾经令你恐惧的事物在阳光下显得渺小。潜意识的信息正在浮出水面。'
    },
    description: '满月悬挂于两座塔楼之间，光芒中隐约可见一张 face。小径上一只狗与一只狼对着月亮嚎叫，一只龙虾正从水中爬出。',
    element: '水',
    planet: '月亮',
    symbol: 'crescent-towers'
  },
  {
    id: 19,
    name: 'The Sun',
    nameCN: '太阳',
    roman: 'XIX',
    keywords: {
      upright: ['喜悦', '活力', '成功', '纯真', '生命力'],
      reversed: ['暂时的阴霾', '内在的喜悦', '延迟的快乐', '过度乐观', '隐藏的阴影']
    },
    meaning: {
      upright: '太阳是最纯净的正面能量——喜悦、活力与全然的生命力。裸身的孩子骑在白马上，向日葵转向太阳。这是庆祝与感恩的时刻。',
      reversed: '逆位暗示阴霾只是暂时的。内在的太阳从未熄灭，只是被云层暂时遮蔽。寻找让你重拾热情与活力的微小事物。'
    },
    description: '巨大的太阳在天空燃烧，光芒四射。裸身的孩子骑在白马上，头戴羽毛，手持红旗。四朵向日葵在墙后盛开。',
    element: '火',
    planet: '太阳',
    symbol: 'radiant-sun'
  },
  {
    id: 20,
    name: 'Judgement',
    nameCN: '审判',
    roman: 'XX',
    keywords: {
      upright: ['觉醒', '重生', '清算', '宽恕', '召唤'],
      reversed: ['自我审判', '拒绝召唤', '逃避责任', '无法宽恕', '未完成的课题']
    },
    meaning: {
      upright: '大天使加百列吹响号角，人们从棺中苏醒。这是精神觉醒与重生的时刻——过往的业力被清算，新的周期在宽恕中开启。',
      reversed: '逆位暗示对自我与他人的严苛审判。可能在逃避内心深处的召唤，或是拒绝放下过去的包袱。宽恕是重生的钥匙。'
    },
    description: '大天使加百列在云端吹响金色号角，下方的人们从石棺中苏醒，张开双臂迎接审判。远处是连绵的雪山。',
    element: '火',
    planet: '冥王星',
    symbol: 'angel-trumpet'
  },
  {
    id: 21,
    name: 'The World',
    nameCN: '世界',
    roman: 'XXI',
    keywords: {
      upright: ['完成', '圆满', '成就', '整合', '宇宙意识'],
      reversed: ['未完成的循环', '最后的努力', '无法收尾', '缺乏整合', '在终点徘徊']
    },
    meaning: {
      upright: '世界牌象征旅程的圆满与自我的整合。舞者在花环中央自由旋转，手持权杖，象征元素的统合与宇宙意识的达成。',
      reversed: '逆位暗示在终点前的最后一步。循环即将完成，却还差一口气。可能需要放下对完美的执念，允许自己在不完美中结束。'
    },
    description: '裸身舞者在月桂花环中央翩翩起舞，手持权杖。四角是四福音书作者的符号——天使、鹰、牛与狮。她已完成了一整个循环。',
    element: '土',
    planet: '土星',
    symbol: 'laurel-wreath'
  }
]

export function getCardById(id: number): TarotCard | undefined {
  return tarotDeck.find(c => c.id === id)
}

export function drawRandomCard(): { card: TarotCard; reversed: boolean } {
  const card = tarotDeck[Math.floor(Math.random() * tarotDeck.length)]
  const reversed = Math.random() > 0.6 // 40% chance reversed
  return { card, reversed }
}

export function drawSpread(type: 'single' | 'three' | 'celtic'): { card: TarotCard; reversed: boolean }[] {
  const count = type === 'single' ? 1 : type === 'three' ? 3 : 5
  const drawn: { card: TarotCard; reversed: boolean }[] = []
  const used = new Set<number>()
  while (drawn.length < count) {
    const idx = Math.floor(Math.random() * tarotDeck.length)
    if (used.has(idx)) continue
    used.add(idx)
    drawn.push({
      card: tarotDeck[idx],
      reversed: Math.random() > 0.6
    })
  }
  return drawn
}
