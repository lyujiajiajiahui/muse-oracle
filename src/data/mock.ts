import type { TarotReading, DrawnCard, DreamEntry, DreamAnalysisResult, DreamSymbolAnalysis } from '@/types'
import { generateId, formatDate } from '@/utils/storage'
import { analyzeDream } from './dreamEngine'

// Tarot interpretation templates
export function generateMockTarotInterpretation(cards: DrawnCard[], spreadType: string): string {
  if (spreadType === 'single') {
    const c = cards[0]
    const position = c.reversed ? '逆位' : '正位'
    const meaning = c.reversed ? c.card.meaning.reversed : c.card.meaning.upright
    const kw = c.reversed ? c.card.keywords.reversed : c.card.keywords.upright
    return `你抽到了**${c.card.nameCN}**（${position}）。

${meaning}

这张牌此刻的关键词是：**${kw.slice(0, 3).join(' · ')}**。

在当前的生命情境中，${c.card.nameCN}的出现提醒你关注${kw[0]}的面向。它不是一个预言，而是一面镜子——映照出你内心已经知道但尚未愿意承认的真相。

建议你在接下来的日子里，花一些时间独处，感受这张牌在你身体中引起的共振。有时候，答案不在思考中，而在感受里。`
  }

  if (spreadType === 'three') {
    const positions = ['过去', '现在', '未来']
    let result = '三张牌的流动揭示了一段完整的能量轨迹：\n\n'
    cards.forEach((c, i) => {
      const pos = c.reversed ? '逆位' : '正位'
      const meaning = c.reversed ? c.card.meaning.reversed : c.card.meaning.upright
      result += `**${positions[i]} — ${c.card.nameCN}（${pos}）**\n${meaning}\n\n`
    })
    result += `过去的影响正在${cards[0].reversed ? '逐渐消退，但阴影仍在' : '发挥作用，为你奠基'}。当下的能量聚焦于${cards[1].card.keywords.upright[0]}，而未来的走向暗示着${cards[2].reversed ? '需要谨慎面对的挑战' : '一个充满可能性的新阶段'}。

三张牌共同编织的讯息是：你正处于一个转化的节点。不必急于改变什么，先允许自己完整地经历这个周期。`
    return result
  }

  // celtic cross (5 cards for demo)
  const positions = ['当下处境', '阻碍/助力', '潜意识根源', '近期过去', '可能走向']
  let result = '五张牌构成了你当前生命图景的全息投影：\n\n'
  cards.forEach((c, i) => {
    const pos = c.reversed ? '逆位' : '正位'
    const meaning = c.reversed ? c.card.meaning.reversed : c.card.meaning.upright
    result += `**${positions[i]} — ${c.card.nameCN}（${pos}）**\n${meaning}\n\n`
  })
  result += `这组牌阵的核心讯息围绕**${cards[0].card.nameCN}**展开。它提醒你，${cards[0].reversed ? '当前感受到的停滞或混乱，实际上是转化必经的阵痛' : '你正站在一个充满力量的位置，手中握有改变的钥匙'}。

${cards[2].card.nameCN}在潜意识位置的出现尤其值得注意——它暗示你内心深处真正渴望的，可能与你表面追求的东西并不相同。给自己一些静默的时间，让潜意识的声音浮现。`
  return result
}

// Dream structured analysis generator — uses deep psychology engine
const symbolOpeners = [
  (name: string) => `当你梦到${name}时，这可能暗示`,
  (name: string) => `${name}的出现，通常反映出你内心`,
  (name: string) => `从心理学角度看，${name}往往代表着`,
  (name: string) => `这个${name}仿佛在告诉你`,
  (name: string) => `注意到${name}在梦中出现，可能说明`,
]

const categoryIcons: Record<string, string> = {
  '自然': '🌿', '动物': '🐾', '人物': '👤', '动作': '⚡', '物品': '📦', '场景': '🏛️', '身体': '🫀'
}

const insightTemplates = [
  (fear: string, desire: string) => `你害怕的「${fear}」和你渴望的「${desire}」，其实是同一件事的两面——当你停止与恐惧对抗，渴望就会自己浮现。`,
  (fear: string, desire: string) => `这个梦在告诉你：「${desire}」的前提，不是先消灭「${fear}」，而是先看见它、承认它、和它坐在一起。`,
  (fear: string, desire: string) => `你一直在用「${fear}」保护自己，却忘了保护机制本身也会成为牢笼。真正的安全，是允许自己同时拥有恐惧和渴望。`,
  (fear: string, desire: string) => `梦境中最真实的部分，不是你经历了什么，而是你同时拥有了「${fear}」和「${desire}」这两份真相。`,
]

export function generateAnalysis(dreamText: string, symbols: string[], emotions: string[], inputMode: string): DreamAnalysisResult {
  const deep = analyzeDream(dreamText, symbols, emotions, inputMode)
  const preview = dreamText.trim().slice(0, 50).replace(/\n/g, ' ')

  // 1. 梦境还原 — 基于深层氛围 + 用户原文
  const dreamRestoration = deep.atmosphere.slice(0, 120) + `你描述「${preview}……」，整个梦境被这种氛围笼罩着，像一段从潜意识深处浮上来的私人影像。`

  // 2. 核心意象 — 从深层分析中提取，每个用不同句式，结合 context + psychology
  const coreSymbols: DreamSymbolAnalysis[] = deep.detectedSymbols.slice(0, 4).map((ds, i) => {
    const sym = ds.symbol
    const opener = symbolOpeners[i % symbolOpeners.length](sym.name)
    let interp = `${opener}${sym.psychology}`
    if (ds.context) {
      interp += `在你描述「${ds.context}」的具体情境中，${sym.name}不再是一个抽象的符号，而是从你的个人经验里生长出来的隐喻。它指向的不仅是「${sym.meanings[0] || '潜意识信号'}」，更是你内心深处一个尚未被命名的感受。`
    } else {
      interp += `在你描述「${preview}……」的整体氛围中，${sym.name}的出现像是一个被潜意识精心挑选的信使，它试图绕过你白天的理性防御，把一个只在夜晚才敢靠近的真相送到你面前。`
    }
    return {
      name: sym.name,
      category: sym.category,
      icon: categoryIcons[sym.category] || '🔮',
      brief: `${sym.name}象征着你潜意识中的${sym.meanings[0] || '深层信号'}`,
      interpretation: interp,
    }
  })

  // 3. 完整解读 — 整合氛围、恐惧、渴望、冲突、心理模式
  let fullInterp = `${deep.atmosphere}\n\n`
  fullInterp += `当你允许这些意象在梦里自由组合时，你的潜意识其实在处理一个更深层的心理议题。你内心的核心恐惧围绕「${deep.coreFear}」展开——这种恐惧不是你软弱的表现，而是你曾经为了生存而形成的保护机制。它曾经帮助过你，但现在它可能正在限制你。\n\n`
  fullInterp += `与此同时，你的灵魂深处渴望着「${deep.hiddenDesire}」。这个渴望不是奢侈，而是你灵魂的基本需求。它之所以「隐藏」，是因为你可能从小就学会了否认它。但否认不等于消失——它只是在梦中找到了出口。\n\n`
  fullInterp += `这种张力在你内心形成了一种拉锯：一方面，${deep.innerConflict.sideA}；另一方面，${deep.innerConflict.sideB}。${deep.innerConflict.bridge}\n\n`
  fullInterp += `${deep.psychologicalPattern}`

  // 4. 洞察 — 基于核心恐惧 + 隐藏渴望 + 情绪，不是随机选
  const insightFn = insightTemplates[emotions.length % insightTemplates.length]
  const insight = insightFn(deep.coreFear, deep.hiddenDesire)

  // 5. 建议 — 带因果链：因为梦中的 X 意味着 Y，所以做 Z
  const suggestions = deep.guidance.slice(0, 2).map((g, i) => {
    if (i === 0) {
      return `因为你梦中的核心意象和氛围都指向「${deep.coreFear}」，这是你的潜意识在发出明确的信号——它在提醒你，这个恐惧曾经保护过你，但现在可能正在成为限制。${g}`
    }
    return `与此同时，你内心深处的「${deep.hiddenDesire}」也需要被回应——它不是奢侈，而是你灵魂的基本需求。如果这个渴望一直被忽视，它就会继续通过梦境来敲门。${g}`
  })

  return {
    dreamRestoration,
    coreSymbols,
    fullInterpretation: fullInterp,
    insight,
    suggestions,
  }
}

// Community mock data
export function generateCommunityReadings(): TarotReading[] {
  const now = new Date()
  return [
    {
      id: 'comm-1',
      date: new Date(now.getTime() - 1000 * 60 * 30).toISOString(),
      spreadType: 'three',
      cards: [],
      interpretation: '三张牌揭示了我正处于一个「结束与开始」的交界。过去的执念像逆位的塔一样崩塌，而未来的星星牌给了我希望。感谢秘语的陪伴，让我能在混乱中看见光。',
      isPublic: true,
      likes: 42,
      likedByMe: false,
    },
    {
      id: 'comm-2',
      date: new Date(now.getTime() - 1000 * 60 * 120).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '今日抽到了月亮牌正位。最近确实有一种被迷雾笼罩的感觉，很多事情看不清楚。解读中说「在看不见的地方，答案正在形成」，这句话让我安心了很多。',
      isPublic: true,
      likes: 28,
      likedByMe: false,
    },
    {
      id: 'comm-3',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 5).toISOString(),
      spreadType: 'celtic',
      cards: [],
      interpretation: '做了一个关于凯尔特十字牌阵的深度解读。五张牌像拼图一样拼出了我当下的全貌——原来我一直逃避的那个决定，潜意识早就知道了答案。隐士牌在「深层指引」位置的出现，提醒我需要给自己一段独处的时间。',
      isPublic: true,
      likes: 67,
      likedByMe: false,
    },
    {
      id: 'comm-4',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 12).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '死神牌逆位。一开始吓了一跳，但解读让我明白，这不是关于肉体的死亡，而是关于旧我的终结。我最近确实在抗拒改变，这张牌温柔地推了我一把。',
      isPublic: true,
      likes: 35,
      likedByMe: false,
    },
    {
      id: 'comm-5',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 24).toISOString(),
      spreadType: 'three',
      cards: [],
      interpretation: '恋人牌、节制牌、世界牌。这个组合太美了。从选择到平衡，最终走向圆满。这三张牌像是一个完整的旅程地图，而我正在中间的位置学习调和。',
      isPublic: true,
      likes: 89,
      likedByMe: false,
    },
    {
      id: 'comm-6',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 36).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '高塔牌正位。好吧，我承认最近确实经历了一场「崩塌」——工作上的变动让我措手不及。但这张牌提醒我，雷电击中的地方，光才能照进来。',
      isPublic: true,
      likes: 51,
      likedByMe: false,
    },
    {
      id: 'comm-7',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 48).toISOString(),
      spreadType: 'three',
      cards: [],
      interpretation: '命运之轮、正义、审判。这个组合让我起鸡皮疙瘩。三张牌都在说同一件事：因果循环正在闭合，我过去的每一个选择都在此刻交汇。审判牌尤其触动我——那个我一直不敢面对的内心声音，终于等到了被倾听的时刻。',
      isPublic: true,
      likes: 73,
      likedByMe: false,
    },
    {
      id: 'comm-8',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 72).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '愚人牌正位。明天要做一个重要决定，抽到了这张牌。解读说「信任你的直觉，即使前路未卜」。好吧，我决定跳了。',
      isPublic: true,
      likes: 96,
      likedByMe: false,
    },
    // Dream posts
    {
      id: 'comm-dream-1',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 2).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '昨晚梦见自己在一片无边无际的森林里迷路，天空是紫色的，脚下的路不断消失又重现。在解梦室里记录了这个梦，解读说我正在探索潜意识的深处，迷路不是因为方向感差，而是因为内心深处还没有准备好面对某些真相。 forest 这个意象反复出现，提醒我需要给自己更多独处的空间。',
      isPublic: true,
      likes: 34,
      likedByMe: false,
      postType: 'dream',
      title: '紫色森林里的迷路',
      emotionTags: ['困惑', '渴望'],
    },
    {
      id: 'comm-dream-2',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 8).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '连续三天梦见自己在考试，但试卷上的字全是模糊的。解梦结果说这是对「被评价」的深层恐惧——现实中最近确实面临一个重要项目的评审。然后抽了一张指引牌，是女祭司正位。她说：「停止寻找外在的解释，安静下来，答案会自己浮现。」我哭了。',
      isPublic: true,
      likes: 56,
      likedByMe: false,
      postType: 'combined',
      title: '考试梦 × 女祭司',
      emotionTags: ['焦虑', '平静'],
    },
    {
      id: 'comm-dream-3',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 20).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '梦见自己在坠落，从很高的地方往下掉，但风很温柔，没有恐惧，只有一种奇异的放松感。解读说这是关于「放下控制」的渴望——我一直在试图掌控生活中的一切，而潜意识在说：你可以松手了。核心恐惧是「失去控制」，隐藏的渴望是「信任」。这个反差让我重新审视了自己的生活。',
      isPublic: true,
      likes: 41,
      likedByMe: false,
      postType: 'dream',
      title: '温柔地坠落',
      emotionTags: ['平静', '渴望'],
    },
    {
      id: 'comm-dream-4',
      date: new Date(now.getTime() - 1000 * 60 * 60 * 28).toISOString(),
      spreadType: 'single',
      cards: [],
      interpretation: '梦见一条蛇从水里游出来，绕着我的脚踝转了三圈，然后消失在水中。周公解梦说蛇主「变化与财运」，现代心理学说这是我潜意识中的性能量与转化力量。然后我抽了一张指引牌——死神牌逆位。两张解读合在一起看：蛇是蜕皮的象征，死神逆位是抗拒结束。原来我一直在抗拒生命中必经的蜕变。',
      isPublic: true,
      likes: 62,
      likedByMe: false,
      postType: 'combined',
      title: '蛇与死神逆位',
      emotionTags: ['恐惧', '困惑'],
    },
  ]
}

// Emotion tags for dreams
export const dreamEmotionTags = ['恐惧', '焦虑', '喜悦', '悲伤', '平静', '困惑', '愤怒', '渴望', '孤独', '被爱', '自由', '压迫']

// Guided questions for dream input
export const guidedQuestions = [
  '能描述一下梦境的整体氛围吗？是明亮还是昏暗？温暖还是冰冷？',
  '梦中让你印象最深的一个画面是什么？',
  '梦里有没有出现你认识的人？他们给你的感觉如何？',
  '如果你在梦中可以选择一个物件带走，你会选什么？为什么？',
  '梦醒时的第一个情绪是什么？试着用一个词形容它。',
  '如果给这个梦起一个标题，它会是什么？',
  '梦里有没有重复出现的元素或场景？',
  '梦中的你和现实中的你，有什么不同吗？',
  '如果梦境是写给你的一封信，它想告诉你什么？',
  '这个梦让你联想到现实生活中的什么事情吗？',
]
