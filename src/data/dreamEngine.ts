import { dreamSymbols } from './dreams'
import { tarotDeck } from './tarot'
import type { DreamSymbol, TarotCard } from '@/types'

export type DreamAnalysis = {
  atmosphere: string
  detectedSymbols: { symbol: DreamSymbol; context: string }[]
  coreFear: string
  hiddenDesire: string
  innerConflict: { sideA: string; sideB: string; bridge: string }
  psychologicalPattern: string
  guidance: string[]
  fullInterpretation: string
  traditionalView: string
}

export type CombinedReading = {
  dreamAnalysis: DreamAnalysis
  tarotCard: { card: TarotCard; reversed: boolean }
  bridgeInterpretation: string
}

// 周公解梦 / 传统文化视角
const traditionalMap: Record<string, string> = {
  water: '《周公解梦》云：「水生财，流水滔滔主大吉。」清水为财源广进，浊水则主口舌是非。水性柔而克刚，梦中见水，往往提示以柔克刚之时运。若在水中畅游，主事业通达；若溺水，则需防小人暗算。',
  fire: '古梦书载：「火烧自身主兴旺，火焰冲天主官升。」火为离卦，象征光明与依附。梦中见火，多主变动。可控之火为贵人相助，失控之火则需谨言慎行，防怒伤肝。',
  wind: '《梦林玄解》：「风行天下，消息流通。」风为巽卦，主入与顺。和风拂面主喜讯将至，狂风大作则主环境将变。梦中听风，往往提示有远方音讯。',
  mountain: '「登山主贵，山崩主凶。」山为艮卦，象征止与静。登山望远主仕途升迁，困于山中则主进退两难。山又有「靠山」之意，梦中见山，常关涉贵人运与根基稳固。',
  forest: '「入林得财，林中生火主大凶。」森林茂盛主家业兴旺，林中迷路则主事有波折。古以树木为「木」德，梦见森林，往往与家族运势、长辈健康相关。',
  ocean: '「见海者，胸怀宽广，主大器晚成。」海为众水所归，象征包容与无量。梦中见海平浪静，主心境开阔；巨浪滔天，则需防情绪失控。古语云：「海纳百川，有容乃大。」',
  sky: '「飞升上天主大吉，天裂主国忧家患。」天空高远，主志向与抱负。仰望星空主思慕远方，天雨则主恩泽降临。古人以天为父，梦见天象，常关涉权威与理想。',
  rain: '「春雨主吉，秋雨主悲，暴雨主讼。」雨为滋润之象，春雨绵绵主姻缘和合、财源滋生。若雨中行路泥泞，则主近期行事有阻，宜静不宜动。',
  snow: '「瑞雪兆丰年，雪中行走主清白。」雪为水之精，主纯洁与覆盖。白雪覆盖旧物，有「万象更新」之意。但若暴雪封门，则主心事积压，宜找人倾诉。',
  sun: '「日出东方，百事亨通。」日为太阳之精，主贵人与光明。梦中晒太阳主健康，日食则主长辈有恙。古人以日为君父，梦见太阳，多与事业权威、男性长辈有关。',
  moon: '「月入怀，主贵子；月落水中，主姻缘。」月为太阴，主女性、情感与隐秘之事。圆月主团圆，缺月主离别。梦见月亮，往往与女性贵人、情感变化、隐秘财富相关。',
  stars: '「星入怀，主大贵；流星过，主吉事。」星为文昌之象，主智慧与功名。繁星满天主前途光明，星坠则主有旧友来访或旧事重提。',
  snake: '《周公解梦》：「蛇入怀中，生贵子；蛇绕身，主有财。」蛇为小龙，亦主阴私与变化。梦中蛇不动主吉，蛇追人主口舌。古人以蛇为灵性之物，梦中见蛇，往往提示有隐秘讯息或转变将至。',
  bird: '「飞鸟入怀，主大喜；鸟飞天，主高升。」鸟为离尘之象，主消息与自由。喜鹊主喜事，乌鸦则需防口舌。梦中见鸟飞翔，往往与升迁、远行、音讯有关。',
  cat: '「猫捕鼠，主得财；猫入宅，主有客。」猫为寅木之象，主灵动与独立。梦中猫温顺主有女性贵人相助，猫凶则主小人暗算。',
  dog: '「犬吠主人，主有财；被犬咬，主有仇。」狗为忠诚之兽，主朋友与守护。黄犬主财，黑犬主讼。梦中见狗，往往与友情、忠诚、守护相关。',
  horse: '「骑马者，主功名；马奔腾，主财运。」马为乾象，主动力与远行。白马主吉，黑马主秘。古人以马为「禄」之象征，梦中见马，多与事业、出行、官运有关。',
  fish: '「鱼跃龙门，主大贵；得鱼者，主有财。」鱼为「余」之谐音，主富足与盈余。金鱼主偏财，鲤鱼主功名。梦中见鱼，传统上为大吉之兆。',
  butterfly: '「蝶舞花间，主姻缘；化蝶飞去，主离别。」蝶为庄周之梦的象征，主变化与短暂之美。梦中见蝶，往往与爱情、蜕变、 artistic 灵感有关。',
  spider: '「蜘蛛结网，主有财；被蛛缠，主有讼。」蛛为巧织之象，主谋划与等待。古人以蜘蛛为「喜子」， dropping from ceiling 主有客至、有喜来。',
  wolf: '「狼来入宅，主有盗；射狼者，主有权。」狼为野性与孤独之象。梦中见狼群，主社交关系之考验；孤狼则主独立之志。',
  bear: '「熊来入山，主有财；被熊追，主有祸。」熊为力量之象，主权威与保护。冬眠之熊主静养，暴怒之熊则需防权威冲突。',
  dragon: '「龙飞上天，主大贵；龙入水，主得财。」龙为中华至尊之象，主权力与祥瑞。梦中见龙，传统上为大吉大利之兆，主有贵人提携、事业腾飞。',
  self: '古人不以「见己」为梦，然若梦中见己做非常之事，往往为魂魄出游之象，主身心分离之兆，宜静养调和。',
  stranger: '「见生人，主有客；生人入门，主有财。」梦中陌生人往往主将有新际遇。然若陌生人面目可怖，则主有未知之忧。',
  mother: '「见母者，主家宅安宁。」母亲为坤卦之象，主包容与滋养。梦中见母亲笑容，主家宅平安；若母亲忧愁，则需关注家人健康。',
  father: '「见父者，主事业。」父亲为乾卦之象，主权威与责任。梦中见父亲，往往与事业、社会地位、男性权威相关。',
  child: '「抱儿者，主有财；儿啼哭，主有忧。」孩童为新生之象，主创意与希望。梦中见孩童欢笑主吉，哭泣则需防意外。',
  teacher: '「见师者，主有学。」老师为智慧之象，主学习与指引。梦中见老师微笑，主有贵人指点；若老师严厉，则主有考验将至。',
  doctor: '「见医者，主病除；医不治，主有忧。」医生为治愈之象。梦中见医生，往往提示需要关注身心健康，宜调养休息。',
  friend: '「见友者，主有助。」朋友为比劫之象，主帮助与竞争。梦中与朋友欢聚，主有贵人相助；若与朋友争执，则主有口舌。',
  enemy: '「见仇人，主有财。」敌人为官杀之象。梦中战胜敌人，主能克服困难；被敌人所伤，则需防小人。',
  lover: '「见情人，主有喜；情人去，主有悲。」情人为桃花之象，主情感与欲望。梦中与恋人相亲，主感情和合；分离则主有误会待解。',
  eyes: '「目明者，主识人；目盲者，主被欺。」眼睛为离火之窗，主洞察与真相。梦中眼睛明亮，主能看清局势；目不能视，则需防被蒙蔽。',
  hands: '「手长者，主得财；手断者，主有失。」手为执行之象，主能力与掌控。梦中手有力，主能掌控局面；手受伤，则主有力不从心之感。',
  hair: '「发长主忧，发落主财。」头发为血之余，主烦恼与魅力。梦中剪发主放下，长发主牵挂。白发则主智慧，黑发主青春。',
  teeth: '《周公解梦》：「齿落更生，子孙兴；齿落不落，主有讼。」牙齿为骨之余，主力量与攻击。梦中掉牙，传统上主家中有变，现代多与焦虑相关。',
  heart: '「心明者，主识人；心痛者，主有情伤。」心为君主之官，主情感与生命。梦中关注心脏，往往提示需要倾听内心真实的声音。',
  blood: '「见血者，主有财；血流不止，主有灾。」血为生命之源，主能量与牺牲。梦中见血，传统上反而主财运，然大量出血则需防精力耗损。',
  bones: '「见骨者，主知本质。」骨骼为支撑之象，主结构与本质。梦中见骨骼，提示需要触及事物核心，放下表面功夫。',
  feet: '「足行者，主远行；足伤者，主有阻。」脚为根基之象，主方向与立足。梦中脚有力，主能稳步前行；脚受伤，则主前路有阻。',
  house: '《周公解梦》：「屋宇更新，主大吉；屋漏，主有灾。」房子为自身之象，主身心状态。新宅主新开始，旧宅主回忆；屋漏则需防健康问题。',
  stairs: '「上楼者，主升迁；下楼者，主退步。」楼梯为升降之象，主地位与意识层次。上楼主进步，下楼主回归；楼梯断则主变故。',
  door: '「开门见山，主大吉；门闭不开，主有阻。」门为机遇之象，主过渡与选择。敞开的门主新机遇，打不开的门主时机未到。',
  window: '「开窗见日，主大喜；窗破，主有漏。」窗户为视野之象，主洞察与开放。明亮的窗户主思路清晰，破窗则需防隐私泄露。',
  bridge: '「过桥者，主渡厄；桥断，主有难。」桥为连接之象，主过渡与克服。顺利过桥主能克服困难，断桥则主转变中遇阻。',
  school: '「入学者，主有进；考试不中，主有忧。」学校为学习之象，主成长与评价。梦中回学校，往往与现实中的「考验」感相关。',
  hospital: '「入院者，主病除；医院阴森，主有忧。」医院为治愈之所。梦中在医院，传统上反而主去病，但阴森氛围则提示需要调养。',
  cemetery: '《周公解梦》：「见坟墓，主大吉，发福。」墓地不是凶兆，而是「结束即开始」的象征。传统上主升官发财，现代多主需要处理「丧失」课题。',
  elevator: '「升者吉，降者凶；急坠，主大惊。」电梯为快速升降之象。上升主地位提升，下坠主失控感。',
  basement: '「入地者，主藏财；地室阴湿，主有隐忧。」地下室为隐藏之象，主潜意识与秘密。探索地下室主挖掘真相，被困则主压抑。',
  labyrinth: '「迷途者，主有惑；出迷宫，主大吉。」迷宫为困惑之象。迷路主现实迷茫，找到出口主问题将解。',
  flying: '《周公解梦》：「飞上天，主大贵。」飞行为超脱之象，主升迁与自由。高飞主志向远大，飞不高则主心有余而力不足。',
  falling: '「坠楼者，主有失势；坠地而不伤，主逢凶化吉。」坠落为失控之象。然若坠地安然，反而主能化险为夷。',
  chased: '「被追者，主有财；追人者，主有权。」被追赶不是凶兆，传统上主有财将至。追赶者往往代表一种需要被面对的能量。',
  exam: '「应试者，主有试；考中者，主大吉。」考试为考验之象。梦中考试往往对应现实中的评价体系，考中则主能胜任。',
  late: '「迟到者，主有阻；赶时间，主有急。」迟到为错过之象。然梦中着急赶路，往往与现实中的时间焦虑相关。',
  naked: '「裸身者，主有财；裸而不羞，主大贵。」裸身为暴露之象。传统上反而主财运，现代多主脆弱与真实。',
  teeth_falling: '《周公解梦》：「齿落更生，子孙兴。」掉牙传统上主家中有喜，然若伴随疼痛，则主有口舌。',
  wedding: '《周公解梦》：「见嫁娶，主有财；婚礼不成，主有变。」婚礼为结合之象。传统上主财运与喜事，然若婚礼中断，则主有变数。',
  driving: '「驾车者，主掌控；车失控，主有变。」开车为人生的驾驭。顺畅主自信，失控主需调整方向。',
  swimming: '「游泳者，主渡厄；溺水，主有险。」游泳为在情绪中穿行。顺流主和谐，逆流主抗争。',
  money: '《周公解梦》：「得钱者，主有财；失钱者，主有灾。」钱为价值之象。得钱主自我价值确认，失钱主价值感动摇。',
  key: '「得匙者，主有权；失匙者，主有失。」钥匙为解决之象。找到钥匙主发现答案，失去钥匙主感到无力。',
  mirror: '「照镜者，主自知；镜破，主有离。」镜子为自我之象。明亮主自我认知清晰，破碎主自我形象动摇。',
  book: '「读书者，主有进；得书，主有财。」书为知识之象。打开的书主学习，无法阅读则主信息压抑。',
  knife: '「持刀者，主有权；被刀伤，主有讼。」刀为决断之象。持刀主有决断力，被刀伤则需防冲突。',
  ring: '「得环者，主有合；环断，主有离。」戒指为循环之象。戴上主承诺，断裂主关系变化。',
  clock: '「钟鸣者，主有信；钟停，主有变。」钟表为时间之象。关注时间主焦虑，停止则主希望暂停。',
  phone: '「接电话，主有信；打不通，主有阻。」电话为沟通之象。接通主沟通顺畅，不通主有障碍。',
  flower: '《周公解梦》：「见花者，主有财；花落，主有悲。」花为美好之象。盛开主生命力，枯萎主美好消逝。',
  crown: '「戴冠者，主大贵；冠落，主有失势。」王冠为成就之象。戴上主自我价值确认，沉重则主成功带来负担。',
}

const atmosphereTemplates: Record<string, string[]> = {
  fear: [
    '你描述的梦境让我感受到一种紧绷的氛围，像是一根即将断裂的弦。这让我想到，你正在经历的这种不安，也许不只是梦里的情节，而是白天醒着时不愿直面的某个角落正在敲门。',
    '你提到的那种恐惧感，在我读来不是敌人，而是一封加急信。它想说：有一部分真实的你已经被忽视了太久，而你的心终于决定不再忍下去。',
    '你描述的逃亡感让我印象深刻——想跑，却被某种无形的力量钉在原地。这让我想到现实中那些让你感到「无处可逃」的具体时刻，它们是不是正在借用梦境向你喊话？',
  ],
  anxiety: [
    '你描述的梦境带着一种躁动的基调，像水面下不断翻涌的暗流。这让我想到，白天那些悬而未决的事，是不是在你睡着之后还在继续运转？',
    '你说到的紧迫感让我想到一个反复出现的画面：时间不够用、路走不完。这让我想问——最近生活中，是不是有什么具体的事情让你真切地感到「快要失控」？',
    '你描述的场景像一面放大镜，把日常的微小担忧放大成了戏剧。这让我想到，这些被放大的忧虑，它们的原型在现实中是什么？',
  ],
  sadness: [
    '你描述的梦境里弥漫着一种温柔的悲伤，像雨后的雾气。这让我想到，你的心灵也许正在为自己举行一场小型哀悼——不是软弱，而是对某个失去、某种告别、或某个从未实现愿望的诚实回应。',
    '你提到的悲伤让我想到，眼泪清洗眼睛，梦中的悲伤也许正在清洗你心里淤积的遗憾。这让我想问：现实中，最近有没有什么具体的「未完成」在隐隐作痛？',
    '你描述的画面带着灰蓝的色调，像旧照片。这让我想到，你最近是不是正在经历一段需要允许自己去感受的丧失——不一定是失去了谁，也可能是一段时光、一种可能性，或一部分自己。',
  ],
  anger: [
    '你描述的愤怒是滚烫的，像地底深处的岩浆。这让我想到，平日里那个温和克制的你，内心是不是有一团从未被允许燃烧的火焰？',
    '你提到的愤怒让我想到一个细节：它往往不是因为「发生了什么」，而是因为「什么都没有发生」。你的边界是不是被越过了太多次，而潜意识正在替你发出那些被咽下去的抗议？',
    '你描述的爆发性能量让我想到现实中那些让你感到无力改变的具体不公。那个场景是什么？梦境正在邀请你重新看见它。',
  ],
  joy: [
    '你描述的梦境像一首轻盈的歌，带着罕见的澄澈。这让我想到，你的内心深处其实知道什么是对的、什么是滋养你的——只是白天太吵，这个声音很少有机会被听见。',
    '你提到的喜悦让我想到，这不是偶然的好梦，而是一种确认。你正在走向的那个方向，即使现实中还有犹豫，你的内心其实已经投了赞成票。',
    '你描述的那种温暖开放感，像阳光穿透云层。这让我想到，你是不是正处于某个重要决定的前夕——而你的潜意识已经知道了答案。',
  ],
  confusion: [
    '你描述的梦境像一张打结的网，每个方向都像是出路，又像是死胡同。这让我想到，现实中你是不是正站在一个具体的路口，害怕选错？',
    '你提到的困惑感让我想到，这个梦其实在强迫你停下来。在现实中，你是不是一直在奔跑，而这个梦在说——你需要允许自己此刻「不知道」。',
    '你描述的场景不断变换，像信号不良的电视。这让我想到，你的内心世界是不是正在经历一次重组——旧的理解方式正在瓦解，新的还没有成形。',
  ],
  longing: [
    '你描述的梦境里有一种深远的渴望，像海平线一样不可触摸。这让我想到，你渴望的也许不是具体的人或物，而是一种你觉得自己从未真正拥有过的感觉——被看见、被允许做自己。',
    '你提到的渴望让我想到一个被小心包裹的伤口。你内心最柔软的部分正在敲门，它在问：「我可以要求更多吗？」现实中，是什么让你学会了说「我不配」？',
    '你描述的那种渴望通常指向一个你从未敢承认的具体需求。它不一定是浪漫的——可能是对创造力的渴望、对归属的渴望，或只是一个「可以脆弱」的许可。',
  ],
  calm: [
    '你描述的梦境像一潭深水，表面平静，下面却有整个宇宙。这让我想到，平静的梦往往出现在内心正在经历深层整合的时候——不是没什么发生，而是太多正在发生，宁静成了唯一的容器。',
    '你提到的平静让我想到，这不是空白，而是一种成就。你已经学会了与自己的阴影共处，不再被情绪的浪潮卷走。这让我想问：最近你跨过了什么具体的门槛？',
    '你描述的那种安宁广阔，像星空下的草原。这让我想到，你是不是刚刚完成了一次内在转变——而你的潜意识在说：「你可以休息了，这一章已经写完了。」',
  ],
  oppression: [
    '你描述的梦境里有一种沉重的压迫感，像胸口上的石头。这让我想到，你是不是正被某些具体的期望所窒息——来自工作、家庭、社会角色，或是你自己强加给自己的标准？',
    '你提到的压迫感让我听到一声求救。你的某一部分正在喊：「这太沉重了。」而在现实中，你是不是还在说「我没事」？',
    '你描述的场景是封闭的，像一间没有窗户的房间。这让我想到，你正在经历的限制感也许不只是外部的——你是不是已经把某种束缚内化为「正常」？',
  ],
  love: [
    '你描述的梦境被一种柔和的光晕笼罩。这让我想到，梦中的爱往往不是为了告诉你关于某个人的真相，而是为了提醒你关于你自己的真相——你值得被爱。',
    '你提到的爱让我想到，那个你爱着的人（或爱着你的人）也许代表了你自己的某个面向。梦境正在邀请你接纳这个面向。',
    '你描述的梦境像一封来自潜意识的信，信封上写着「致我珍贵的那部分」。这让我想到，你是不是最近对自己过于严苛——而你的内心在说：「请对自己温柔一点。」',
  ],
}

const fearMap: Record<string, string[]> = {
  water: ['失去控制的恐惧', '被情绪淹没的恐惧'],
  fire: ['自我毁灭的恐惧', '愤怒失控的恐惧'],
  snake: ['被背叛的恐惧', '性能量的恐惧'],
  falling: ['地位下降的恐惧', '对失败的恐惧'],
  chased: ['问题追上来的恐惧', '被真相抓住的恐惧'],
  teeth: ['衰老的恐惧', '无力感'],
  teeth_falling: ['衰老的恐惧', '无力感'],
  house: ['安全感崩塌的恐惧', '自我认同动摇的恐惧'],
  stranger: ['未知自我的恐惧', '不被接纳的恐惧'],
  death: ['结束的恐惧', '改变带来的未知恐惧'],
  naked: ['被看穿的恐惧', '脆弱的恐惧'],
  exam: ['被评判的恐惧', '准备不足的恐惧'],
  elevator: ['失控的恐惧', '地位不稳定的恐惧'],
  default: ['不被爱的恐惧', '无意义的恐惧', '被遗忘的恐惧', '失去控制的恐惧'],
}

const desireMap: Record<string, string[]> = {
  flying: ['对自由的深切渴望', '逃离束缚的愿望'],
  mountain: ['征服挑战的渴望', '证明自己的愿望'],
  ocean: ['回归母体的渴望', '与更大整体连接的渴望'],
  child: ['重拾纯真的渴望', '被无条件接纳的愿望'],
  star: ['希望被点亮的渴望', '被指引的愿望'],
  sun: ['被看见的渴望', '活出真实自我的愿望'],
  friend: ['归属的渴望', '被理解的愿望'],
  wedding: ['整合与承诺的渴望', '完整性的愿望'],
  bridge: ['跨越障碍的渴望', '连接对立面的愿望'],
  door: ['新开始的渴望', '进入未知的愿望'],
  default: ['被真正理解的渴望', '活出真实自我的渴望', '放下负担的自由', '被全然接纳的渴望'],
}

const conflictTemplates = [
  {
    sideA: '渴望自由与冒险',
    sideB: '害怕失去安全感',
    bridge: '真正的安全不是不离开，而是相信自己无论走到哪里都能重新扎根。',
  },
  {
    sideA: '想要被看见、被认可',
    sideB: '害怕暴露真实自我后被拒绝',
    bridge: '那些因为你真实的样子而离开的人，本来就没有真正停留过。',
  },
  {
    sideA: '追求完美与控制',
    sideB: '内心渴望放手与松弛',
    bridge: '完美是一个金色的牢笼。真正的力量在于允许事情不完美，然后仍然相信自己值得被爱。',
  },
  {
    sideA: '独立的渴望',
    sideB: '对连接的深层需求',
    bridge: '独立与依赖不是对立的两极。真正的独立是敢于依赖，同时也敢于在需要时离开。',
  },
  {
    sideA: '理性的声音在说「应该」',
    sideB: '感性的声音在说「想要」',
    bridge: '你的「想要」比你的「应该」更接近真实的你。试着在一天中做一件纯粹因为「想要」而做的事。',
  },
  {
    sideA: '对外展示的强大与自信',
    sideB: '内心深处那个需要被保护的孩子',
    bridge: '强大不是不需要保护，而是敢于承认自己也脆弱。那个孩子一直在等你说一句：「没关系，我在这里。」',
  },
  {
    sideA: '想要改变现状的冲动',
    sideB: '害怕改变带来的不确定',
    bridge: '不确定性不是敌人。所有的成长都发生在已知的边界之外。你的恐惧只是在保护你——感谢它，然后前进。',
  },
  {
    sideA: '对过去的怀念与执着',
    sideB: '对未来的焦虑与不安',
    bridge: '你既不活在过去，也不活在未来。你唯一拥有的时刻是此刻。试着用五分钟，只做此刻需要做的事。',
  },
]

const guidancePool = [
  '今晚睡前，花 3 分钟闭上眼睛，重新感受梦中最强烈的那个画面，然后把此刻身体的感觉直接写在手机备忘录里——不用造句，只写形容词，比如「紧绷」「发冷」「发胀」。',
  '明天起床后，给梦里的那个「你」写一封三句话的信。第一句写「我看见你了」，第二句写「你当时很……」，第三句写「如果你需要，我希望现实中可以……」。',
  '把这个梦里让你印象最深的一个意象，变成今天一个具体的身体动作。如果梦见坠落，今天就做三次深呼吸；如果梦见被困，今天就出门走一条没走过的路。',
  '明天找一个你信任的人，不用讲完整个梦，只把梦里最真实的一个情绪片段告诉对方，比如「我梦见自己在找东西，特别着急」，然后问对方：「你最近有没有类似的时刻？」',
  '如果梦里有声音，试着在洗澡或独处时，用自己的嘴把那个声音说出来。哪怕是低语。让身体记住那个频率，而不是只在脑子里回想。',
  '今晚把手机闹钟往前调 5 分钟，醒来的第一件事不是看手机，而是把梦里的最后一个画面在脑海里定格 10 秒钟，然后写下 5 个关键词。',
  '选一个梦里出现的颜色，今天穿一件这个颜色的衣服，或者把这个颜色涂在纸上贴在桌前。用视觉信号提醒自己：这个梦还在和你对话。',
  '如果梦里有人在追你，明天挑一个你一直拖延的小事直接做完；如果梦里你在追别人，明天给一个你想联系却犹豫的人发一条简短的消息。',
  '把这个梦当成一条微博来发——限制在 140 字以内，必须包含一个情绪词和一个身体感受词。字数的限制会逼你说出最核心的东西。',
  '明晚入睡前，在纸上画一个梦里出现过的形状，不需要画得像，只需要一笔画出轮廓。画完后把它放在枕头底下，作为和潜意识的「接头暗号」。',
]

const tarotBridgeTemplates: Record<number, string[]> = {
  0: [ // Fool
    '梦境中的迷茫与不安，正需要愚人那种「虽千万人吾往矣」的勇气。你的潜意识在说：即使看不清前路，也要迈出第一步。',
    '愚人牌与这个梦境共同指向一个主题——放下对「准备好」的执念。你永远不会完全准备好，但你可以永远保持开放。',
  ],
  1: [ // Magician
    '梦境揭示了你内在的资源，而魔术师牌确认：你已经拥有改变现状所需的一切。不要向外寻找答案，答案在你手中。',
    '这个梦是在提醒你，你比想象中更有力量。魔术师说：「显化。」你的恐惧和渴望都是能量——学会引导它们。',
  ],
  2: [ // High Priestess
    '梦境中那些无法言说的感受，正是女祭司守护的领域。停止寻找外在的解释，安静下来，答案会自己浮现。',
    '女祭司邀请你像对待一个珍贵的秘密一样对待这个梦。不是所有真相都需要被说出来——有些只需要被知道。',
  ],
  3: [ // Empress
    '梦境中的渴望与缺失，在皇后牌中找到了回应。你值得被滋养，值得享受生命的美好。允许自己去「要」。',
    '这个梦可能是在告诉你：你付出太多了。皇后说——先填满自己的杯子，才能溢出给他人。',
  ],
  4: [ // Emperor
    '梦境的混乱需要皇帝的秩序来平衡。不是所有感受都需要被沉浸其中——有时候，建立边界就是最大的慈悲。',
    '这个梦与皇帝牌共同指向一个课题：你需要的不是更多感受，而是更多结构。给自己制定规则，然后遵守它。',
  ],
  5: [ // Hierophant
    '梦境中的困惑可能在传统智慧中找到回响。不是要你盲从，而是让你知道——你不是第一个经历这些的人。',
    '教皇牌与这个梦一起说：向有经历的人学习。但记住，最终的选择权永远在你。',
  ],
  6: [ // Lovers
    '梦境中的拉扯与选择，正是恋人牌的核心课题。重要的不是选A还是选B，而是选择时是否忠于自己。',
    '这个梦可能是在揭示一个被忽视的事实：你一直在为别人的期待做选择。恋人牌说——这次，选你自己。',
  ],
  7: [ // Chariot
    '梦境中的对立力量，在战车牌中找到了驾驭之道。你不是要消灭任何一方，而是要让它们共同前进。',
    '战车牌与这个梦共同传递一个讯息：你的内在冲突不是缺陷，而是动力。驾驭它，而不是被它撕裂。',
  ],
  8: [ // Strength
    '梦境中那个让你恐惧的部分，正是力量牌邀请你温柔拥抱的对象。不是征服，而是驯服——用爱。',
    '这个梦可能在说你一直在用错误的方式处理困难。力量牌说：柔软比强硬更有力量。',
  ],
  9: [ // Hermit
    '梦境的深度需要隐者的独处来消化。不要急着找人讨论——先给自己一段静默的时光。',
    '隐者牌与这个梦一起说：答案不在外面，在内心。但你需要先关掉所有的噪音，才能听到它。',
  ],
  10: [ // Wheel of Fortune
    '梦境中的无常感，在命运之轮中得到了确认。一切都在变化——你的痛苦不会永恒，你的快乐也不会。学会在轮转中找到中心。',
    '这个梦与命运之轮共同指向一个真相：你不是受害者，你是共同创造者。转动轮盘的，也有你的手。',
  ],
  11: [ // Justice
    '梦境中的失衡感，需要正义牌的天平来校准。问问自己：你对别人公平吗？更重要的是——你对自己公平吗？',
    '这个梦可能在揭示一个你一直在回避的真相。正义牌说：面对它。真相可能不舒服，但它是唯一能让你自由的东西。',
  ],
  12: [ // Hanged Man
    '梦境中的无力感，在倒吊人牌中转化为智慧。有时候，最好的行动就是不行动——等待本身就是一种力量。',
    '倒吊人与这个梦一起说：你不需要立刻知道答案。悬挂在空中的时候，试着用新的角度看世界。',
  ],
  13: [ // Death
    '梦境中的结束感，在死神牌中找到了意义。这不是毁灭，而是转化——旧的皮肤正在脱落，新的你正在诞生。',
    '死神牌与这个梦共同传递一个温柔的讯息：放手吧。你紧抓着的东西，其实已经死了。让它安息。',
  ],
  14: [ // Temperance
    '梦境中的极端情绪，需要节制牌的中道。你不是要压抑任何一方，而是要让它们融合——像水与酒的混合。',
    '节制牌与这个梦一起说：你的内在对立面正在寻求和解。给它们时间，让它们慢慢融合。',
  ],
  15: [ // Devil
    '梦境中的束缚感，在恶魔牌中照见了真相。锁链是松的——你随时可以离开，但首先要意识到自己是在自愿停留。',
    '恶魔牌与这个梦共同揭示一个秘密：你的枷锁不是别人给的，是你自己戴上的。看清这一点，就是解放的开始。',
  ],
  16: [ // Tower
    '梦境中的崩塌感，在塔牌中得到了解释。那些你以为坚固的东西，其实建立在沙上。让它倒——只有倒了的塔，才能重建。',
    '塔牌与这个梦一起说：不要害怕崩溃。雷电劈中的地方，光才能照进来。',
  ],
  17: [ // Star
    '梦境中的希望，在星星牌中得到了确认。即使在最黑暗的夜晚，星辰也不会熄灭。你的内在指引一直都在。',
    '星星牌与这个梦共同传递一个治愈的讯息：你已经度过了最艰难的部分。现在，是时候让希望重新生长了。',
  ],
  18: [ // Moon
    '梦境中的迷雾，在月亮牌中找到了共鸣。不是所有东西都需要被看清——有些真相需要在朦胧中被感受。',
    '月亮牌与这个梦一起说：你的恐惧在很大程度上是幻象。但它们背后的感受是真实的。关注感受，不要执着于故事。',
  ],
  19: [ // Sun
    '梦境中的光明，在太阳牌中得到了放大。即使在解读阴影的过程中，也不要忘记——你内在的光从未熄灭。',
    '太阳牌与这个梦共同指向一个简单的真相：你是完整的。不需要修复，不需要改变——只需要认出这一点。',
  ],
  20: [ // Judgement
    '梦境中的召唤，在审判牌中得到了回应。你的灵魂正在催促你醒来——不是醒来面对世界，而是醒来面对自己。',
    '审判牌与这个梦一起说：原谅自己。你一直在用过去的错误惩罚现在的自己。是时候让那个旧版本的你安息了。',
  ],
  21: [ // World
    '梦境中的循环感，在世界牌中完成了闭环。你已经走过了很长的路——这个梦是毕业典礼，不是入学考试。',
    '世界牌与这个梦共同确认：你正在完成一个重要的周期。下一个循环已经在等待，而你比上一次更强大。',
  ],
}

function getDominantEmotion(emotions: string[]): string {
  if (emotions.length === 0) return 'confusion'
  const priority = ['fear', 'anxiety', 'anger', 'sadness', 'oppression', 'confusion', 'longing', 'love', 'joy', 'calm']
  for (const p of priority) {
    const match = emotions.find(e => {
      const map: Record<string, string> = {
        '恐惧': 'fear', '焦虑': 'anxiety', '喜悦': 'joy', '悲伤': 'sadness',
        '平静': 'calm', '困惑': 'confusion', '愤怒': 'anger', '渴望': 'longing',
        '孤独': 'longing', '被爱': 'love', '自由': 'joy', '压迫': 'oppression',
      }
      return map[e] === p
    })
    if (match) return p
  }
  return 'confusion'
}

function detectSymbolsInText(text: string): DreamSymbol[] {
  const found: DreamSymbol[] = []
  const used = new Set<string>()
  for (const sym of dreamSymbols) {
    if (text.includes(sym.name) && !used.has(sym.id)) {
      found.push(sym)
      used.add(sym.id)
    }
  }
  return found.slice(0, 5)
}

function pickFromArray<T>(arr: T[], seed: string): T {
  let hash = 0
  for (let i = 0; i < seed.length; i++) hash = ((hash << 5) - hash) + seed.charCodeAt(i)
  const idx = Math.abs(hash) % arr.length
  return arr[idx]
}

export function analyzeDream(
  text: string,
  selectedSymbols: string[],
  emotions: string[],
  inputMode: string
): DreamAnalysis {
  const dominantEmotion = getDominantEmotion(emotions)
  const detected = detectSymbolsInText(text)
  const seed = text.slice(0, 30) + emotions.join('')

  // Merge detected + selected symbols
  const symbolNames = new Set(selectedSymbols)
  for (const d of detected) symbolNames.add(d.name)
  const allSymbols = Array.from(symbolNames).slice(0, 4)

  // Build atmosphere
  const atmospherePool = atmosphereTemplates[dominantEmotion] || atmosphereTemplates.confusion
  const atmosphere = pickFromArray(atmospherePool, seed)

  // Build detected symbols with context
  const symbolAnalysis: { symbol: DreamSymbol; context: string }[] = []
  for (const name of allSymbols) {
    const sym = dreamSymbols.find(s => s.name === name)
    if (!sym) continue

    // Find surrounding context in text
    const idx = text.indexOf(name)
    let context = ''
    if (idx >= 0) {
      const start = Math.max(0, idx - 15)
      const end = Math.min(text.length, idx + name.length + 15)
      context = text.slice(start, end).replace(/\n/g, ' ')
    }

    symbolAnalysis.push({ symbol: sym, context })
  }

  // Core fear
  let fearCandidates: string[] = []
  for (const name of allSymbols) {
    const sym = dreamSymbols.find(s => s.name === name)
    if (sym && fearMap[sym.id]) {
      fearCandidates.push(...fearMap[sym.id])
    }
  }
  if (fearCandidates.length === 0) fearCandidates = fearMap.default
  const coreFear = pickFromArray(fearCandidates, seed + 'fear')

  // Hidden desire
  let desireCandidates: string[] = []
  for (const name of allSymbols) {
    const sym = dreamSymbols.find(s => s.name === name)
    if (sym && desireMap[sym.id]) {
      desireCandidates.push(...desireMap[sym.id])
    }
  }
  if (desireCandidates.length === 0) desireCandidates = desireMap.default
  const hiddenDesire = pickFromArray(desireCandidates, seed + 'desire')

  // Inner conflict
  const conflict = pickFromArray(conflictTemplates, seed + 'conflict')

  // Psychological pattern
  const patterns = [
    `你倾向于在感到${emotions[0] || '不安'}时，通过${symbolAnalysis[0]?.symbol.name || '梦境'}的象征来处理情绪。这是一种健康的自我调节机制——你的心灵在睡眠中替你承担了白天无法处理的重担。`,
    `这个梦境揭示了一个反复出现的模式：当现实中的某种需求（${hiddenDesire}）未被满足时，你的潜意识会用${symbolAnalysis[0]?.symbol.name || '象征'}来提醒你。这不是巧合，而是你的内在智慧在运作。`,
    `你在梦中体验的${emotions[0] || '复杂情绪'}，往往对应着现实中一种被理性压抑的感受。你的意识在说「我很好」，但你的身体和梦境知道真相。`,
  ]
  const psychologicalPattern = pickFromArray(patterns, seed + 'pattern')

  // Guidance
  const guidance = [
    pickFromArray(guidancePool, seed + 'g1'),
    pickFromArray(guidancePool, seed + 'g2'),
  ]

  // Traditional view
  let traditionalView = ''
  if (symbolAnalysis.length > 0) {
    traditionalView = '### 传统文化视角\n\n'
    for (const { symbol } of symbolAnalysis) {
      const trad = traditionalMap[symbol.id]
      if (trad) {
        traditionalView += `**${symbol.name}**\n${trad}\n\n`
      }
    }
    traditionalView += '——\n*以上解读融合《周公解梦》及传统象数之学，供你参考。古梦书重「象」与「兆」，现代心理学重「心」与「情」，两者殊途同归，皆指向对自我的更深理解。*\n\n'
  }

  // Build full interpretation
  let fullInterp = ''

  fullInterp += `## 梦境氛围扫描\n\n${atmosphere}\n\n`

  if (symbolAnalysis.length > 0) {
    fullInterp += `## 核心意象解析\n\n`
    for (const { symbol, context } of symbolAnalysis) {
      fullInterp += `**${symbol.name}**\n`
      if (context) {
        fullInterp += `在「${context}」这个情境中，${symbol.name}不再是词典里的定义，而是你个人经验的投射。`
      } else {
        fullInterp += `你选择的这个意象，是你的潜意识从无数可能性中挑选出的信使。`
      }
      fullInterp += `${symbol.psychology}\n\n`
    }
  }

  fullInterp += `## 你的潜意识在说什么\n\n`
  fullInterp += `### 核心恐惧\n${coreFear}。这种恐惧不是你软弱的表现，而是你曾经为了生存而形成的保护机制。它曾经帮助过你，但现在它可能正在限制你。试着对它说：「我看到你了，谢谢你曾经的保护，但我现在已经足够强大了。」\n\n`
  fullInterp += `### 隐藏的渴望\n${hiddenDesire}。这个渴望不是奢侈，而是你灵魂的基本需求。它之所以「隐藏」，是因为你可能从小就学会了否认它。但否认不等于消失——它只是在梦中找到了出口。\n\n`

  fullInterp += `## 内在冲突\n\n`
  fullInterp += `你的内心正在经历一场拉锯战：\n\n`
  fullInterp += `**一方在说：** ${conflict.sideA}\n\n`
  fullInterp += `**另一方在说：** ${conflict.sideB}\n\n`
  fullInterp += `**和解之路：** ${conflict.bridge}\n\n`

  fullInterp += `## 心理模式\n\n${psychologicalPattern}\n\n`

  fullInterp += `## 给你的建议\n\n`
  guidance.forEach((g, i) => {
    fullInterp += `${i + 1}. ${g}\n\n`
  })

  fullInterp += `——\n*梦境不是预言，而是你与自己的一场深夜对话。这个解读只是一个起点，真正的答案永远在你心中。*`

  return {
    atmosphere,
    detectedSymbols: symbolAnalysis,
    coreFear,
    hiddenDesire,
    innerConflict: conflict,
    psychologicalPattern,
    guidance,
    fullInterpretation: fullInterp,
    traditionalView,
  }
}

export function drawGuidanceCard(): { card: TarotCard; reversed: boolean } {
  const card = tarotDeck[Math.floor(Math.random() * tarotDeck.length)]
  const reversed = Math.random() > 0.6
  return { card, reversed }
}

export function combineDreamAndTarot(
  dreamAnalysis: DreamAnalysis,
  tarotResult: { card: TarotCard; reversed: boolean }
): CombinedReading {
  const { card, reversed } = tarotResult
  const seed = dreamAnalysis.coreFear + card.name

  const templates = tarotBridgeTemplates[card.id] || [
    '这张牌与你的梦境形成了一种深刻的共鸣。它们共同指向你内在世界的一个重要真相。',
    '梦境揭示了你的感受，而这张牌揭示了你可以如何应对。两者合在一起，就是一幅完整的地图。',
  ]

  const bridgeText = pickFromArray(templates, seed)

  const mainSymbol = dreamAnalysis.detectedSymbols[0]
  const symbolName = mainSymbol?.symbol.name || '梦境意象'
  const symbolPsych = mainSymbol?.symbol.psychology?.slice(0, 40) || '潜意识信号'
  const kw = reversed ? card.keywords.reversed[0] : card.keywords.upright[0]

  let bridgeInterp = '「梦境 × 塔罗：深层指引」\n\n'
  bridgeInterp += `你抽到了${card.nameCN}${reversed ? '（逆位）' : '（正位）}。\n\n`

  // 深度桥接：梦境意象 + 塔罗牌在同一个心理维度共振
  if (mainSymbol) {
    bridgeInterp += `你梦中的${symbolName}和${card.nameCN}在同一个心理维度上产生了共振。${symbolName}象征着你内心${symbolPsych}，而${card.nameCN}${reversed ? '的逆位' : '的正位'}则代表着${card.meaning[reversed ? 'reversed' : 'upright'].slice(0, 50)}。它们不是在说两件不同的事，而是在用不同的语言描述同一个真相。\n\n`
  } else {
    bridgeInterp += `${bridgeText}\n\n`
  }

  // 牌义与梦境氛围的呼应
  if (reversed) {
    bridgeInterp += `逆位的${card.nameCN}为这个梦境补充了一个关键视角：${card.meaning.reversed}。这与你在梦中体验到的${dreamAnalysis.atmosphere.slice(0, 20)}形成了呼应——你的潜意识正在通过「${kw}」这个主题，邀请你重新检视生活中某个被忽略的领域。\n\n`
  } else {
    bridgeInterp += `${card.nameCN}的正位能量与你的梦境交织：${card.meaning.upright}。梦境中的${symbolName}正是这张牌想要传递给你的讯息在潜意识层面的预演——两者都在提醒你关注「${kw}」这个核心议题。\n\n`
  }

  // 整合建议：具体、有因果链、和梦境相关
  bridgeInterp += `给你的整合建议：因为你梦中的${symbolName}提示了「${dreamAnalysis.coreFear}」与「${dreamAnalysis.hiddenDesire}」之间的张力，而${card.nameCN}则代表「${kw}」，所以在接下来的一周内，每当这种内在拉扯出现时，你可以做一件具体的事——`
  if (reversed) {
    bridgeInterp += `写下「如果${card.nameCN}逆位来指引这个情境，它在提醒我什么？」，然后把答案折起来放在枕头下。不需要逻辑通顺，让直觉来回答。`
  } else {
    bridgeInterp += `主动做一件和「${kw}」相关的小事，哪怕只是换一个颜色的杯子喝水。用身体的行动来回应潜意识的讯息。`
  }
  bridgeInterp += '\n\n'

  bridgeInterp += '——\n塔罗与梦境，是通往潜意识的两扇门。当它们同时打开时，你站在中间，看见了真正的自己。'

  return {
    dreamAnalysis,
    tarotCard: tarotResult,
    bridgeInterpretation: bridgeInterp,
  }
}
