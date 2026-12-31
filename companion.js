(() => {
 const cast=[
 ['帕姆','车厢里就你一位乘客？那列车长陪你坐到下一站，帕！','还有 # 位乘客在和你一起奋战。车票收好，发车啦，帕！','检票时间到！单位、正负号，还有最后一小问，都带齐了帕？','别在车厢里跑呀，题目又不会跳车，帕！'],
 ['黑塔','只有你？正好。把这道题讲给我听，看看能不能让我感兴趣。','还有 # 人和你一起奋战。答案可以一样，理由呢？','先假设二极管截止，再算两端电位。连假设都懒得验？','人偶可不会替你考试。去，把分段波形画完。'],
 ['三月七','就咱俩啦！等你算对这道题，咱拍张照留个纪念！','还有 # 人跟你一起奋战！来，镜头看这里，比个耶！','咔嚓！定格静态工作点。接下来，该画交流通路啦！','等一下！题里还给了信号源内阻，咱是不是漏算分压了？'],
 ['景元','四下清静，正好与你手谈一局。先落子在静态工作点，如何？','还有 # 人与你一同奋战。棋局各有快慢，不必抢先。','先辨沟道，再看偏置。胜负往往在落子之前便有了分晓。','将军也有打盹的时候。歇一歇，再看源极电阻可曾旁路。'],
 ['丹恒','这里很安静。我整理智库，你慢慢算。','还有 # 人与你一同奋战。记录留给我，你专心推导。','左减右是差模，两者的平均是共模。别漏掉后一项。','先确认输出端。左集电极和右集电极，差模增益符号相反。'],
 ['白厄','只剩我们了。那就从这一步开始，把火种传下去吧。','还有 # 位同行者与你并肩奋战。下一段路，一起走。','先找到中频增益，再向两端寻找下降 3 dB 的位置。','走过的路不会白费。上一题的错因，正是下一题的线索。'],
 ['遐蝶','周围好安静呀。你慢慢写，我和小伊都会陪着你。','还有 # 人和你一起奋战。你看，连蝶群都循着光来了。','让小伊陪你检查一次吧。两边的电源，都算进去了么？','“此时”和“最大”只有几个字的距离，别让它们悄悄飞走了。'],
 ['银狼','单排？行，我陪你打。先把这一关的机制摸清。','还有 # 人和你一起奋战。匹配成功，准备开一局？','发现一个常见 Bug。AF 是环路增益，A 下标 f 才是闭环增益。','输出看取样，输入看混合。两个判定都过了，才算通关。'],
 ['流萤','现在只有我们呀。那就慢慢来，等写完这题，一起去吃橡木蛋糕卷吧。','还有 # 人在和你一起奋战。能和大家一起度过这样的时间，真好。','先看看运放有没有在线性区工作。虚短也有它的使用条件呀。','我会在这里等你。再仔细看一眼，积分式前面是不是少了个负号？'],
 ['星','单人开拓也能开宝箱。这道题的步骤分，我全都要。','还有 # 名开拓者与你一起奋战。现在是组队时间。','方波为正，接地的反相积分器往下走。别问，问就是我画反过。','已获得任务物品「上下门限」。隐藏任务，求回差。'],
 ['姬子','就我们两个人，正好。咖啡还热着，慢慢来。','还有 # 人和你一起奋战。看来今晚得多煮几杯咖啡了。','沿电流走一圈吧。桥式整流的两个半周，经过负载的方向应当一致。','抵达终点前，不妨回头看看。有没有哪一道题，还差最后一句话？']
 ]
 const faces=['','9e211c2739835762','99c8f51b15b592ed','22ba5197f7fefcb1','84eb014af5896e8c','86f01a05f873cbb4','e1db9f59fd5e2a35','52952855e5ceec57','ad21d576c06f24ca','cdd8e7d6606c9318','2a339b3b523e8a97']
 const frog=['奶蛙','池塘里就咱俩。呱把草稿纸摊好了，陪你再算一题！','还有 # 人和你一起奋战！呱，池塘里热闹起来啦！','呱把肚子都笑圆了，你可别把负号也笑丢了。','呱！写完拍一拍口袋，单位、回差、占空比都带上了吗？']
 const plain=['自习室','现在只有你在线。专心做好手头这一题，就有收获。','此刻还有 # 人与你一起奋战。','做完一题，回看题干，把每个要求逐项勾完。','用单位和数量级检查答案，再开始下一题。']
 const reminders=[
  '前方到站「交卷」！请检查随身物品，特别是散落在草稿纸上的答案，帕！',
  '实验记录里只写了“导通”？阳极和阴极各是多少伏，我要看证据。',
  '等等，别翻页！咱发现了一个小细节，题目要的是电源那一端的增益吗？',
  '漏极接哪一路，源极又接哪一路？看清棋盘，便知道这一着该往哪里走。',
  '恒流源固定的是总电流。两支路如何分配，取决于差模输入。',
  '把两端的截止频率标在同一条轴上吧。从下限到上限，就是这一程的带宽。',
  '一对功率管就像两只蝴蝶呢。你算的是其中一只的损耗，还是两只一起的？',
  '遇到浮地负载就开双坐标。输出等于上端减下端，别让默认接地这个 Bug 过关。',
  '如果是恒定输入，我们可以先算斜率。这样画到下一次翻转，心里就有底了。',
  '调查结果：这个电容没有瞬移的能力。翻转前后，电容电压连续。',
  '咖啡滤纸得滤掉细渣。换成电源滤波，你想留下的是哪一部分呢？'
 ]
 for(const [i,role] of cast.entries())role.push(reminders[i])
 frog.push('先别呱唧呱唧地翻页。用爪爪数一数，题目问了几件事？')
 plain.push('把每个待求量圈起来，核对题号、单位和正负号。')

 // 41 位刷题搭子 · 模电专属台词
 // [姓名, 定位, 独自在线, 多人在线, 提示1, 提示2, 提示3]
 const buddies=[
  ['昔涟','记忆的执笔人','自习室里只有你吗？那就把今天每一道电路的故事慢慢写完吧。','还有 # 位同行者一起在算模电。今天的电路，从这里翻开。','先定静态工作点，再画微变等效电路，两张图别混在一起哦。','差分对单端输入也有共模分量，别让那一半悄悄溜走了。','写完大题再回看一眼：单位、正负号和最后一小问都留下来了吗？'],
  ['绯英','举牌应援员','当当！举牌的工作交给我，静态分析和小信号你只管落笔！','还有 # 人和你一起刷模电！加油牌已经举高高啦！','看到信号源内阻 Rs，别忘了乘上输入分压 Ri/(Rs+Ri) 呀！','双电源乙类功放供电功率要乘 2，少算一个电源我会亮黄牌的哦。','每算完一小问我就举一次牌，把待求量全勾完再翻页吧！'],
  ['姬子','领航员','咖啡刚好。给自己留一杯的时间，把放大电路的思路理顺吧。','还有 # 人和你一起奋战。看来今晚得多煮几杯咖啡了。','先判断组态再写公式：共射反相、共集跟随、共基同相。','求乙类功放实际输出功率时，先确认题目给的是“此时”还是“最大”。','抵达终点前不妨回头数一数，题干里是不是藏着没答的小问？'],
  ['星期日','秩序的指挥','请允许我为今天的模电练习定个拍子。先直流，再交流。','还有 # 人与你一同练习。请保持节奏，步步为营。','判断负反馈先短路输出端：反馈随 uo 归零为电压，否则为电流。','串增并减定输入电阻，流增压减定输出电阻，秩序分明。','振荡电路需相位与幅值同时满足；单凭增益大于 1 尚不足以起振。'],
  ['砂金','风险分析师','朋友，这套模电卷子拿时间下注，稳拿步骤分才算赢家。','还有 # 人在同场竞技。别在简单单位换算上交学费。','MOS 共源带载增益是 -gm(RD∥RL)，跨导算完可别忘乘并联电阻。','AF 是环路增益，Af 才是闭环增益，押错符号可是会翻盘的。','最大管耗不出现在最大输出功率处，这手底牌提前记好。'],
  ['不死途','线索侦探','案卷摊开吧。二极管到底导通还是截止，先假设再验电流。','还有 # 位同行者一起查案。每一处电位都得有凭有据。','交流分析要把恒定参考电压置零；求实际输出电位时再把它请回来。','遇到浮地负载别随便接地，输出电压等于两端电位之差。','三点式振荡只看四字线索：射同余异。'],
  ['青雀','摸鱼计时员','太卜司今日排班，先算通一道差分放大，剩下的再议。','还有 # 人一起摸鱼……啊不是，一起刷模电！','把单位组合记成顺口溜：V 除 kΩ 得 mA，mS 乘 kΩ 无量纲。','文氏桥起振看 Rf>2Rg，稳幅看 Rf=2Rg，两张牌别摸混了。','大题太长就先列等号占好位，做完一格勾一格最省心。'],
  ['万敌','攻坚先锋','把最难那道两级差分压轴题指出来。我陪你正面拆了它。','还有 # 位同行者并肩推进。硬骨头，一起啃。','级间耦合别忘了把后级输入电阻并联到前级负载里。','单端输入拆成差模 uid 与共模 uic=ui/2，两路叠加再乘第二级增益。','先算准，再求快。画错波形就顺着斜率正负重推一遍。'],
  ['赛飞儿','寻宝客','嘘，我闻到了藏在比较器占空比里的送分题。一起挖出来？','还有 # 人在场内寻宝。别让会做的分从草稿纸上溜走。','高电平在一个周期里分成两段时，记得把两段时间加起来算占空比！','看到“分别”“并求”“标出”，赶紧圈起来，全是藏着的分。','变压器判振走瞬时极性法，同名端同步升降，错了就对调一侧绕组。'],
  ['希儿','地火突击手','磨蹭什么？挑一道最头疼的反馈电路，咱俩直接拿下它。','还有 # 人一起在冲刺。别卡在半路，往下推！','正反馈比较器工作在非线性区，别顺手套虚短！','求最大不失真输出先减去饱和压降 |UCES|，别直接拿 VCC 平方。','写完算式回头看一眼正负号，共射反相别丢了负号。'],
  ['缇宝','接力小队','我们分好工啦！一个画直流通路，一个画交流通路，还有一个查单位！','还有 # 人和我们一起接力刷模电，冲呀！','三节 RC 高通移相能凑够 180°，配上反相放大就能凑成 360° 哦！','NPN 管 UE=UB-0.7V，PNP 管 UE=UB+0.7V，我们帮你盯着正负号！','最后一题算完别急着走，三个人一起核对有没有漏空！'],
  ['卡芙卡','节奏掌控者','听我说，别被满图三极管吓住。先只看电源、电阻和静态电流。','还有 # 人在安静自习。把呼吸放慢，按部就班。','深度负反馈下 Af≈1/F，但题目若给了有限开环增益 A，就用 A/(1+AF)。','反相积分器永远记住：方波为正三角波降，方波为负三角波升。','两只功率管合起来是总管耗 PV-Po，问单管记得除以 2。'],
  ['爻光','观局者','看电路如观局。先辨清共射、共集、共基，再落子求参数。','还有 # 人同席推演。先观全局结构，再动细处计算。','发射极电阻是否被电容旁路，决定了交流增益与输入电阻的走势。','理想尾电流源锁住总电流，故共模输入下两支路电流纹丝不动。','外加测试源求输出电阻时，独立输入置零、保留内阻、断开外载。'],
  ['刃','断句人','复杂电路，切开。先直流，后交流。','还有 # 人在场。专心眼前的电路。','E 进 C 出，同相。B 进 C 出，反相。','单位检查。±12V 电源算不出几百伏。','漏题，比不会更可惜。逐项打勾。'],
  ['球棒浣熊','银河开拓侠','球棒带了，示波器带了，草稿纸……刚刚是不是拿去垫面包了？','还有 # 名开拓者组队刷模电！这一波步骤分我全都要！','方波为正，接地的反相积分器往下走！别问，问就是咱画反过！','已接取隐藏任务：算出上下门限后，顺手相减求回差电压 ΔUT！','交卷前巡查：源电压增益 Avs、占空比、总管耗，一个都别漏！'],
  ['三月兔','快门应援员','快看这边，三、二、一！咱把画好交流通路的帅气瞬间拍下来啦！','还有 # 人跟你一起奋战！来，镜头看电路图，比个耶！','咔嚓！定格静态工作点 Q！接下来算 rbe、画微变等效图！','耳朵竖起来啦！题目给的是信号源电压 us，记得算输入分压呀！','波形图拍特写：幅值、翻转时刻、时间轴单位全标上才算满分！'],
  ['汪汪丹','智库管理员','汪。模电智库已展开。三极管与 MOS 组态对照表随时可查。','还有 # 人与你一同自习。公式记录交给我，你专心推导。','左减右为差模，两者均值是共模。单端输入时 uic=ui/2。汪。','电压串联反馈增输入减输出，反馈深度为 1+AF。','比较器翻转前后，电容电压不能突变。汪，只提醒这一次。'],
  ['周天鸽','和声指挥','咕。请容我为今天的模电复习起个调。第一拍，先辨管型与组态。','还有 # 人同声共振。每一级放大，皆须前后衔接得当。','请区分端口增益 Av 与源电压增益 Avs，切莫漏了信号源内阻。','负反馈稳定增益的要诀在于灵敏度缩为 1/(1+AF)。咕咕。','画迟滞比较器滞回曲线前，先定清同相还是反相，莫画反箭头方向。'],
  ['火花','反转剧场','欢迎来到今天的电路反转剧场！听说有些放大器正假装自己能起振？','还有 # 位观众在线！快看，两节 RC 移相凑不够 180° 呢！','嘿嘿，是不是又把 Uc 对地电位和 Uce 管压降混成同一个数啦？','差分对从左进右出是同相，从左进左出才反相，别被小反转绕晕！','负反馈能把失真和温漂压下去，代价嘛——当然是牺牲一部分增益。'],
  ['普狸策','随车记者','前方记者普狸策发来现场报道！今日模电刷题列车准点发车！','还有 # 位同学正在同车厢刷题！头条焦点：零漏题通关！','快讯提醒：已知功放效率 η 反推实际峰值，用 Uom=4ηVCC/π！','记者核稿：空载与带载电压法求 Ro，公式是 RL(Uoc/UL - 1)！','校样收尾：把每个待求量提前写好等号，答完逐个打勾不留白！'],
  ['那刻夏','追问者','一个近似公式若说不清成立前提，请先别急着往电路里代。','还有 # 人在线。记住，推导逻辑比死记结论可靠得多。','深度负反馈近似 Af≈1/F 需要 AF≫1，否则老实代精确公式。','为什么两节普通 RC 无法提供 180° 相移？单节在有限频率下恒小于 90°。','先判断工作区再算增益：管子若已饱和或截止，小信号模型便不成立。'],
  ['风堇','自习室值班员','小伊卡也准备好草稿纸啦。算小信号算累了，先活动下肩膀哦。','还有 # 人和你一起刷模电，车厢里暖暖的呢。','两只功率管就像一对小翅膀，算单管管耗记得把总管耗除以 2 哦。','别着急，把直流通路里的电容当开路、交流通路里的直流电源接地。','写完大题深呼吸，用常识核一遍：输出幅值可不能超过电源电压呀。'],
  ['停云','巧言说书人','恩公，今日这桩电路买卖，几分钟便能把四种反馈组态分清。','还有 # 人一同研习。小女子先替恩公备好草稿与公式。','输出端短路看反馈是否消失，这招辨电压电流反馈最是灵验。','乙类功放电源出多少功率、负载拿多少功率，差额全记在管耗账上。','求输出电阻时负载 RL 不算在内部，这笔账可别算重了。'],
  ['飞霄','速练将军','热身完毕！选择判断稳准狠，大题步步不漏项，出发！','还有 # 人一起在赛道上冲刺！保持这个节奏！','看见 MOS 管先定 gm，紧接着看漏极总负载 RD∥RL。','波形发生器先判比较器门限，再算积分斜率 -u方波/(RC)，一气呵成！','交卷前留出专查时间：漏题、正负号、单位，三巡必过！'],
  ['知更鸟','和声领唱','再复杂的多级放大也能拆成单级小节。我们先把第一级唱顺吧。','还有 # 人陪你一起听这首电路协奏曲。','放大倍数、输入电阻、输出电阻，一级一级顺着信号流写清楚。','画三角波与方波时把时间轴上下对齐，峰顶谷底自然一目了然。','每道大题先写清待求符号，答卷的层次会清爽许多。'],
  ['黄泉','归途引路人','若一时忘了某组态公式，画出微变等效电路，KVL/KCL 也能带你走回终点。','还有 # 人与你同在途中。不必慌张，一步步推导即可。','停下看一眼：电容对直流开路、对交流近似短路，这是最稳的路标。','单端输出从哪一侧集电极取出，决定了差模增益的正负。','记不住推论时，回到端口定义 Ri=ui/ii、Ro=ut/it。'],
  ['黑天鹅','忆者','让我看看，哪一张小信号等效图正等着你重新清晰起来？','还有 # 人在同一段自习记忆里前行。','共射与共源、共集与共漏一一映照，把它们成对留在记忆里吧。','带参考电压的运放电路，交流算增量反馈系数，直流保留偏置电位。','把错题里弄混的符号并排写下，下次考场一眼就能认出真身。'],
  ['真理医生','自习室主讲','把笔拿出来。别只背结论，把微变等效电路画给我看。','还有 # 人在场。能讲清负反馈如何稳定增益，才算合格。','rbe 里的 26mV/IEQ 单位是欧姆，别和千欧直接相加减！','只看波形解析点头没用。自己标出上下门限与翻转时刻再画一遍。','负反馈改变闭环增益与阻抗，绝不改变基本放大器自身的开环参数。'],
  ['阮·梅','观察记录员','这次只改变一个元件——把发射极旁路电容拿掉，观察增益与 Ri 如何变化。','还有 # 人一同记录实验数据。结果与模型吻合。','引入负反馈后闭环增益灵敏度降为原来的 1/(1+AF)，请记录这一变化。','比较理想恒流源与有限尾电阻，差异集中体现在共模增益上。','当饱和压降不可忽略时，最大不失真幅值变为 VCC-|UCES|。'],
  ['藿藿','互助同桌','我、我也怕算错三级放大和反馈……咱俩互相盯着正负号好不好？','还有 # 人和我们一起自习，心里踏实多啦！','别怕别怕，先把题目里“分别”“并求”圈出来，就不会漏答啦！','你算差模增益，我帮你核对单位换算——mV 乘增益还是 mV 哦！','再看一眼题干呀，人家问的是单管管耗还是两管总管耗呀？'],
  ['镜流','剑术教习','先定心，再识图。今日只练一处最易失手的电路细节。','还有 # 人同台砺剑。落笔之前，先辨正负。','直流通路定静态，交流通路定动态，二者不可混杂。','起振看环路增益大于一且相移合拍，缺一不可。','算完结果以电源电压为尺，越界即知有误。'],
  ["黑塔","天才俱乐部","只有你？正好。把这道题讲给我听，看看能不能让我感兴趣。","还有 # 人和你一起奋战。答案可以一样，理由呢？","先假设二极管截止，再算两端电位。连假设都懒得验？","人偶可不会替你考试。去，把分段波形画完。","实验记录里只写了“导通”？阳极和阴极各是多少伏，我要看证据。"],
  ["三月七","列车摄影师","就咱俩啦！等你算对这道题，咱拍张照留个纪念！","还有 # 人跟你一起奋战！来，镜头看这里，比个耶！","咔嚓！定格静态工作点。接下来，该画交流通路啦！","等一下！题里还给了信号源内阻，咱是不是漏算分压了？","等等，别翻页！咱发现了一个小细节，题目要的是电源那一端的增益吗？"],
  ["景元","神策将军","四下清静，正好与你手谈一局。先落子在静态工作点，如何？","还有 # 人与你一同奋战。棋局各有快慢，不必抢先。","先辨沟道，再看偏置。胜负往往在落子之前便有了分晓。","将军也有打盹的时候。歇一歇，再看源极电阻可曾旁路。","漏极接哪一路，源极又接哪一路？看清棋盘，便知道这一着该往哪里走。"],
  ["丹恒","列车护卫","这里很安静。我整理智库，你慢慢算。","还有 # 人与你一同奋战。记录留给我，你专心推导。","左减右是差模，两者的平均是共模。别漏掉后一项。","先确认输出端。左集电极和右集电极，差模增益符号相反。","恒流源固定的是总电流。两支路如何分配，取决于差模输入。"],
  ["白厄","逐火战士","只剩我们了。那就从这一步开始，把火种传下去吧。","还有 # 位同行者与你并肩奋战。下一段路，一起走。","先找到中频增益，再向两端寻找下降 3 dB 的位置。","走过的路不会白费。上一题的错因，正是下一题的线索。","把两端的截止频率标在同一条轴上吧。从下限到上限，就是这一程的带宽。"],
  ["遐蝶","冥河引蝶","周围好安静呀。你慢慢写，我和小伊都会陪着你。","还有 # 人和你一起奋战。你看，连蝶群都循着光来了。","让小伊陪你检查一次吧。两边的电源，都算进去了么？","“此时”和“最大”只有几个字的距离，别让它们悄悄飞走了。","一对功率管就像两只蝴蝶呢。你算的是其中一只的损耗，还是两只一起的？"],
  ["银狼","骇客搭档","单排？行，我陪你打。先把这一关的机制摸清。","还有 # 人和你一起奋战。匹配成功，准备开一局？","发现一个常见 Bug。AF 是环路增益，A 下标 f 才是闭环增益。","输出看取样，输入看混合。两个判定都过了，才算通关。","遇到浮地负载就开双坐标。输出等于上端减下端，别让默认接地这个 Bug 过关。"],
  ["流萤","失熵少女","现在只有我们呀。那就慢慢来，等写完这题，一起去吃橡木蛋糕卷吧。","还有 # 人在和你一起奋战。能和大家一起度过这样的时间，真好。","先看看运放有没有在线性区工作。虚短也有它的使用条件呀。","我会在这里等你。再仔细看一眼，积分式前面是不是少了个负号？","如果是恒定输入，我们可以先算斜率。这样画到下一次翻转，心里就有底了。"],
  ["星","银河开拓者","单人开拓也能开宝箱。这道题的步骤分，我全都要。","还有 # 名开拓者与你一起奋战。现在是组队时间。","方波为正，接地的反相积分器往下走。别问，问就是我画反过。","已获得任务物品「上下门限」。隐藏任务，求回差。","调查结果：这个电容没有瞬移的能力。翻转前后，电容电压连续。"],
  ["姬子·经典","星穹领航员","就我们两个人，正好。咖啡还热着，慢慢来。","还有 # 人和你一起奋战。看来今晚得多煮几杯咖啡了。","沿电流走一圈吧。桥式整流的两个半周，经过负载的方向应当一致。","抵达终点前，不妨回头看看。有没有哪一道题，还差最后一句话？","咖啡滤纸得滤掉细渣。换成电源滤波，你想留下的是哪一部分呢？"]
 ]

 const file=location.pathname.split('/').pop()
 const customPage=file==='mayuan.html'||file==='probability.html'
 const id=Number(file.match(/module-M(\d+)/)?.[1]||({'amplifiers.html':2,'topology.html':4,'oscillators.html':9,'oscillation.html':9,'triangle-wave.html':9,'square-wave.html':9,'mock.html':10,'final-2026.html':10,'sprint.html':7}[file]||0))
 const ANALOG_KEY='sr_analog_buddy_v1',SHARED_KEY='sr_study_buddy_v1',FROG_KEY='sr_frog_buddy_v1'
 // 17 位奶蛙家族刷题搭子（仅奶蛙版使用，跨三科共用）
 const frogCast=[
  ['奶蛙','池塘自习室长','池塘里风平浪静，呱把草稿纸摊好了，陪你慢慢算！','呱！这一题算得真稳，池塘给你鼓掌！','别急别急，呱把错题记在小荷叶上了，咱们再算一遍。','先别急着翻解析，用爪爪把关键公式写一遍吧，呱！','写完拍一拍口袋：单位、正负号和最后一小问都带齐了吗，呱？'],
  ['小奶蛙','课前预习员','小奶蛙举手报道！今天先从小小的题开始热身吧，呱～','好耶！小奶蛙蹦得比荷叶还高啦！','没关系呀，小奶蛙刚才也算错了一步，一起改过来！','盖住答案，试着把第一步讲给小奶蛙听吧！','题目里藏着“不”“错误”这种词，小奶蛙帮你圈出来哦！'],
  ['奶蛋','圆滚滚计时员','咕噜咕噜～在奶蛋滚完这圈之前，咱们搞定这一题！','满分像奶蛋一样圆润！','磕到一点小坑没关系，滚起来继续往前！','先把思路整理成蛋壳里稳稳的三步吧。','做完一套卷记得巡检未做清单，别留白蛋哦！'],
  ['奶鼠','细节探测员','吱吱！奶鼠闻到了题干里藏着的隐藏条件！','细节全抓住了，这一分稳进粮仓！','哎呀漏了个小前提，奶鼠带你回去扒出来！','先圈出所有已知数字和单位，再下笔。','遇到“此时”和“最大”差两个字，奶鼠提醒你先看清！'],
  ['奶粉','能量补给员','刷题辛苦啦！先干了这杯热乎乎的复习能量！','元气满满，答得漂亮！','能量掉了一格，看懂解析立刻满血复活！','一步步来，把长推导拆成几小口慢慢消化。','熬夜刷题记得多喝水，大脑清醒才不丢分哦！'],
  ['奶狗','忠实陪读汪','汪汪！只要你坐在书桌前，奶狗就一直蹲在旁边陪你！','好厉害！奶狗摇尾巴转圈圈！','不气馁不气馁，奶狗陪你把这道错题啃下来！','先自己试着写写思路，写完咱们再对答案！','交卷前像奶狗巡逻一样把每一小问检查一遍！'],
  ['奶豆','碎片记忆豆','一颗小奶豆装一个知识点，今天能攒几颗呢？','叮咚！又一颗知识点稳稳入袋！','这颗豆子有点滑，放进错题罐里多盘两遍！','把大段结论压缩成三个关键词，像豆子一样好记。','易混概念成对放进罐子里对比，考场一眼分清！'],
  ['奶屎','反套路大师','嘿嘿，别被出题人的障眼法熏晕了，看清陷阱！','漂亮！所有坑都被你绕过去了！','踩坑啦！没事，踩过一次下次闭眼都能躲开！','选择题先排除一眼荒谬的，剩下的仔细验算。','算完看看数量级合不合理，离谱答案一眼识破！'],
  ['豆奶','温润稳心员','不慌不忙，像喝温豆奶一样保持平静的节奏吧。','顺滑通关，思路很清爽呢。','稍微卡了一下，深呼吸，从定义重新推一遍。','先理顺前因后果，答案自然水到渠成。','大题写清每一步公式，步骤分也能稳稳拿满。'],
  ['奶鸡','早起打鸣官','喔喔喔！新的一轮刷题开始啦，打起精神！','准点命中！精神百倍！','打个盹漏看条件啦？抖抖羽毛再看一遍！','先定个小目标：搞定眼前这三题再休息！','看到“分别求”记得一个都别落下，喔！'],
  ['奶格玛','求和硬核派','西格玛之力启动！把分散的知识点全部累加起来！','Σ 求和完毕，结果精准无误！','少加了一项或漏了系数？核对一下上下限！','画个小草图或列个表，复杂关系立刻清晰。','方差、平方和、自由度，每一项都别漏算！'],
  ['奶猫','高冷监考官','喵。本猫就趴在草稿纸旁边看着你写，别想偷懒。','勉强算你过关，本猫批准下一题。喵。','写歪了。用爪子按住这一行，重新算。','先合上答案，自己能推出来才算真会。','字迹和等号对齐一点，阅卷老师看着也舒服。喵。'],
  ['奶鱼','顺流演算员','咕噜噜～顺着已知条件游过去，答案就在前面！','一跃过龙门，这题拿下！','游偏了一点点，回到分叉口重新选方向！','顺着信号流或条件链一步步写，别跳步。','算完检查一下边界条件，别游出定义域啦！'],
  ['大耳奶兜','听题小能手','大耳朵竖起来啦！把题目要求仔细听清楚再动笔！','听得真准，问啥答啥一分不漏！','刚才是不是漏听了半句话？大耳朵再帮你读一遍！','把题干里的每个问号都标上序号，逐个击破！','别答非所问：问什么求什么，最后写清结论！'],
  ['奶神','考场欧气神','诚心刷题者，奶神赐你一眼看穿压轴题的灵光！','神迹显现！这道题已被你彻底征服！','小小磨炼而已，收进错题本便是成神之路！','扎实推导就是最强的玄学，继续保持！','考场心态稳如泰山，会的题一分都不丢！'],
  ['奶天使','温柔守护者','别给自己太大压力呀，每弄懂一题都是实打实的进步。','真棒！送你一枚闪闪发光的小光环～','错题不是坏事，它是在帮你提前排雷呢。','累了就伸个懒腰，再接着看下一道吧。','相信这几天认真刷过的每一题，明天都会帮到你！'],
  ['奶跳蛙','冲刺小飞蛙','蹦！五题冲刺准备就绪，一起跳到终点吧！','起飞！这一题干脆利落！','落地稍微晃了一下，调整姿势再跳一次！','先求准再求快，节奏稳了速度自然上来！','最后冲刺阶段，抓牢基础和中档题最划算，蹦！']
 ]
 window.frogCast=frogCast
 function readFrogBuddy(){
  try{
   const v=localStorage.getItem(FROG_KEY)
   if(v!==null&&/^\d+$/.test(v)&&frogCast[+v])return +v
  }catch{}
  return 0
 }
 let frogPicked=readFrogBuddy()
 function readInitialBuddy(){
  try{
   const own=localStorage.getItem(ANALOG_KEY)
   const shared=localStorage.getItem(SHARED_KEY)
   if(shared!==null&&/^\d+$/.test(shared)&&buddies[+shared])return +shared
   if(own==='default')return -1
   if(own!==null&&/^\d+$/.test(own)&&buddies[+own])return +own
   const my=JSON.parse(localStorage.getItem('sr_mayuan_tju_v1')||'null')
   if(my&&typeof my.person==='number'&&buddies[my.person])return my.person
  }catch{}
  return -1
 }
 let picked=customPage?-1:readInitialBuddy()

 const room=document.createElement('div')
 room.className='room'
 room.innerHTML='<button class="buddy" aria-label="换一句台词" title="点我换一句"><img alt=""><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#f3c17a" d="M10 22Q1 16 7 2Q18 6 20 19M38 22Q47 16 41 2Q30 6 28 19"/><ellipse cx="24" cy="30" rx="18" ry="15" fill="#705047"/><ellipse cx="24" cy="33" rx="15" ry="11" fill="#fff4db"/><path fill="#db6144" d="M8 22 6 15Q22 7 42 15L39 23Z"/><path fill="#362643" d="M7 21H40Q24 30 7 21"/><circle cx="24" cy="17" r="3" fill="#ffda78"/><path d="M17 31v2m14-2v2m-10 3q3 4 6 0" stroke="#463343" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg></button><div class="room-talk"><b></b><span class="room-line"></span></div>'+(customPage?'':'<button type="button" class="buddy-pick" aria-label="挑选刷题搭子">换搭子</button>')+'<details><summary title="在线统计设置"></summary><div class="room-help"><label><input type="checkbox" checked> 参与在线统计</label><p>按最近约 45 秒的活跃浏览器估算，不含自己。同一浏览器多页合并。离开或断网后数字可能稍有延迟。</p><p>通过 EMQX 公共频道发送临时随机编号和在线信号。频道公开，服务商可见连接 IP。不发送答案、笔记或题号。关闭后仅显示学习提示。</p></div></details>'
 const anchor=document.querySelector('.hero,.mhead,.topbar,nav')||document.querySelector('header,h1')
 const hero=document.querySelector('.hero')
 ;(hero||document.querySelector('.mhead')||anchor).after(room)

 const talk=window.StudyTalk
 let state='waiting',count=0,index=0,roleName='',roleTips=[]
 const speaker=id
 const qs=s=>room.querySelector(s)
 const chibi=document.getElementById('chibi')
 const chibiImg=chibi?.querySelector('img')
 const bubbleWho=document.querySelector('#bubble .who')
 if(chibiImg&&!chibiImg.dataset.origSrc)chibiImg.dataset.origSrc=chibiImg.getAttribute('src')||''
 if(bubbleWho&&!bubbleWho.dataset.origWho)bubbleWho.dataset.origWho=bubbleWho.textContent||''

 function syncChibi(){
  if(!chibi||!chibiImg||customPage)return
  const isFrog=document.body.classList.contains('frog'),isPlain=document.body.classList.contains('plain')&&!isFrog
  if(!isFrog&&!isPlain&&picked>=0&&buddies[picked]){
   chibi.classList.add('custom-buddy')
   const src='study-stickers/'+(picked+1)+'.svg?v=3'
   if(chibiImg.getAttribute('src')!==src)chibiImg.src=src
   chibiImg.alt=buddies[picked][0]
   if(bubbleWho)bubbleWho.textContent=buddies[picked][0]
  }else{
   chibi.classList.remove('custom-buddy')
   if(!chibi.dataset.speaker&&chibiImg.dataset.origSrc&&chibiImg.getAttribute('src')!==chibiImg.dataset.origSrc){
    chibiImg.src=chibiImg.dataset.origSrc
   }
   if(!chibi.dataset.speaker&&bubbleWho&&bubbleWho.dataset.origWho){
    bubbleWho.textContent=bubbleWho.dataset.origWho
   }
  }
 }

 function render(){
   const isFrog=document.body.classList.contains('frog'),isPlain=document.body.classList.contains('plain')&&!isFrog
   const useBuddy=!customPage&&!isFrog&&!isPlain&&picked>=0&&buddies[picked]
   let name,lines,src
   if(isFrog&&!customPage){
    const fb=frogCast[frogPicked]||frogCast[0]
    name=fb[0]
    lines=[fb[0],fb[2],'还有 # 位同学在池塘一起刷题！'+fb[2],fb[6],fb[5],fb[3]]
    src='milk/'+String(frogPicked).padStart(2,'0')+'.webp'
   }else if(useBuddy){
    const b=buddies[picked]
    name=b[0]
    lines=[b[0],b[2],b[3],b[4],b[5],b[6]]
    src='study-stickers/'+(picked+1)+'.svg?v=3'
   }else{
    const role=isFrog?frog:isPlain?plain:cast[speaker]
    name=role[0]
    lines=role
    src=isFrog?'milk/00.webp':!isPlain&&speaker?'figures/'+faces[speaker]+'.png':''
   }
   room.dataset.state=state
   room.classList.toggle('has-sticker',!!useBuddy||isFrog)
   qs('b').textContent=name
   roleName=name
   roleTips=lines.slice(3)
   if(!customPage)talk?.mount(name)
   const fallback=lines[state==='live'?(count?2:1):3].replace('#',String(count))
   qs('.room-line').textContent=isPlain||customPage?fallback:talk?.greeting(name)||fallback
   renderCount()
   const img=qs('img')
   img.hidden=!src
   qs('svg').style.display=src?'none':'block'
   if(src&&img.getAttribute('src')!==src)img.src=src
   img.alt=name
   const pb=qs('.buddy-pick')
   if(pb)pb.textContent=isFrog?'换奶蛙':'换搭子'
   syncChibi()
 }
 function renderCount(){
   room.dataset.state=state
   qs('summary').textContent=state==='live'?(count?'同伴 '+count:'独自自习'):state==='off'?'已关闭':state==='offline'?'人数暂不可用':'连接中'
 }
 function next(){
   const line=qs('.room-line')
   line.textContent=talk?.chat(roleName,'analog',roleTips)||roleTips[index++%roleTips.length]
 }
 qs('.buddy').onclick=next

 if(!customPage){
  let dialog=null
  function ensurePicker(){
   if(dialog)return dialog
   dialog=document.createElement('dialog')
   dialog.className='buddy-picker'
   dialog.setAttribute('aria-labelledby','analog-pickhead')
   dialog.innerHTML='<form method="dialog"><div class="bp-head"><h2 id="analog-pickhead">选择刷题搭子</h2><button aria-label="关闭">×</button></div></form><div class="bp-grid"></div><p class="bp-note">共 41 位刷题搭子，台词为模电复习原创编写；选「本页默认」可切回各车站原有角色。</p>'
   document.body.append(dialog)
   dialog.addEventListener('click',e=>{
    if(e.target===dialog){dialog.close();return}
    const b=e.target.closest('button[data-pick]')
    if(!b)return
    const v=Number(b.dataset.pick)
    const changed=v!==(document.body.classList.contains('frog')?frogPicked:picked)
    if(document.body.classList.contains('frog')){
     frogPicked=v
     index=0
     try{localStorage.setItem(FROG_KEY,String(v))}catch{}
    }else{
     picked=v
     index=0
     try{
      localStorage.setItem(ANALOG_KEY,v<0?'default':String(v))
      if(v>=0)localStorage.setItem(SHARED_KEY,String(v))
      else localStorage.removeItem(SHARED_KEY)
     }catch{}
    }
    dialog.close()
    delete chibi?.dataset.speaker
    if(changed)window.dispatchEvent(new Event('study:buddy'))
    render()
   })
   return dialog
  }
  function openPicker(){
   const d=ensurePicker()
   const isFrog=document.body.classList.contains('frog')
   d.classList.toggle('frog-mode',isFrog)
   if(isFrog){
    d.querySelector('#analog-pickhead').textContent='选择奶蛙搭子'
    d.querySelector('.bp-note').textContent='奶蛙家族共 17 位成员，呱！切换后会同步到三门课的奶蛙版。'
    d.querySelector('.bp-grid').innerHTML=
     frogCast.map(([name,job],i)=>'<button type="button" data-pick="'+i+'" aria-pressed="'+(frogPicked===i)+'"><img src="milk/'+String(i).padStart(2,'0')+'.webp" alt="'+name+'"><b>'+name+'</b><small>'+job+'</small></button>').join('')
   }else{
    d.querySelector('#analog-pickhead').textContent='选择刷题搭子'
    d.querySelector('.bp-note').textContent='共 41 位刷题搭子，台词为模电复习原创编写；选「本页默认」可切回各车站原有角色。'
    const stationName=cast[speaker][0]
    const stationImg=speaker?'<img src="figures/'+faces[speaker]+'.png" alt="'+stationName+'">':'<span class="bp-pam" aria-hidden="true">🚂</span>'
    d.querySelector('.bp-grid').innerHTML=
     '<button type="button" data-pick="-1" aria-pressed="'+(picked<0)+'">'+stationImg+'<b>本页默认</b><small>'+stationName+'</small></button>'+
     buddies.map(([name,job],i)=>'<button type="button" data-pick="'+i+'" aria-pressed="'+(picked===i)+'"><img src="study-stickers/'+(i+1)+'.svg?v=3" alt="'+name+'"><b>'+name+'</b><small>'+job+'</small></button>').join('')
   }
   d.showModal()
   d.querySelector('[aria-pressed="true"]')?.scrollIntoView({block:'nearest'})
  }
  qs('.buddy-pick')?.addEventListener('click',openPicker)
 }

 room.addEventListener('room-state',e=>{
  state=e.detail.status;count=e.detail.count
  // A new arrival should not erase a line the reader just requested.
  renderCount()
 })
 let modeName=''
 function syncAppearance(){
  const mode=document.body.classList.contains('frog')?'frog':document.body.classList.contains('plain')?'plain':'star'
  if(mode===modeName)return
  modeName=mode
  index=0
  document.querySelector('.buddy-picker[open]')?.close()
  document.querySelector('#bubble')?.classList.remove('show')
  if(mode!=='star')clearOverlay()
  render()
 }
 new MutationObserver(syncAppearance).observe(document.body,{attributeFilter:['class']})
 function syncChoice(){
  if(customPage)return
  picked=readInitialBuddy()
  frogPicked=readFrogBuddy()
  if(chibi)delete chibi.dataset.speaker
  index=0
  render()
 }
 addEventListener('pageshow',e=>{if(e.persisted)syncChoice()})
 addEventListener('storage',e=>{if(!e.key||[SHARED_KEY,FROG_KEY,ANALOG_KEY].includes(e.key))syncChoice()})
 document.addEventListener('pointerdown',e=>{if(!room.contains(e.target))qs('details').open=false})
 room.onkeydown=e=>{if(e.key==='Escape')qs('details').open=false}

 if(chibi){
  let tip=0,hide
  function bubble(greet){
    if(document.body.classList.contains('plain')||document.hidden)return
    const n=Number(document.querySelector('.zone:hover')?.dataset.mid.slice(1)||chibi.dataset.speaker||id||10)
    const role=picked>=0?buddies[picked]:cast[n]
    const tips=role.slice(picked>=0?4:3)
    const msg=document.getElementById('bubtxt')
    msg.textContent=(greet?talk?.greeting(role[0],new Date(),true):talk?.chat(role[0],'analog',tips))||tips[tip++%tips.length]
    if(bubbleWho&&picked>=0)bubbleWho.textContent=role[0]
    document.getElementById('bubble').classList.add('show')
    clearTimeout(hide)
    hide=setTimeout(()=>document.getElementById('bubble').classList.remove('show'),4500)
  }
  const welcome=setTimeout(()=>{
    if(!scrollY&&!location.hash&&!document.querySelector('dialog[open],.hsr-clear,.fb-mask.show')&&
       !document.activeElement?.matches('input,textarea,select')&&chibi.getClientRects().length)bubble(true)
  },430)
  chibi.addEventListener('click',()=>{clearTimeout(welcome);bubble(false)})
  document.addEventListener('pointerdown',()=>clearTimeout(welcome),{once:true,passive:true})
  document.querySelectorAll('.zone').forEach(z=>{
   function select(){
    if(picked>=0||document.body.classList.contains('plain'))return
    chibi.dataset.speaker=z.dataset.mid.slice(1)
    chibi.querySelector('img').src=z.querySelector('.avatar img').src
    document.querySelector('#bubble .who').textContent=z.dataset.who
    document.getElementById('bubble').classList.remove('show')
   }
   z.addEventListener('mouseenter',select)
   z.addEventListener('focus',select)
  })
 }
 render()

 // 翁法罗斯主线任务通关幕（星铁金色任务完成页，居中渐显并保持 3 秒自动关闭）
 const CLEAR_KEY='sr_mission_cleared_v1'
 const MISSION_CATALOG={
  // 模电十站 + 专项
  'analog:M1':['门扉之启，王座之终','门扉啊，叩声仍激荡梦中','模拟电子技术 · 01 半导体器件与二极管'],
  'analog:M2':['英雄未死之前','初日啊，逐退群星与残月','模拟电子技术 · 02 基本放大电路'],
  'analog:M3':['走过安眠地的花丛','纺锤啊，难纴岁月的经纬','模拟电子技术 · 03 场效应管放大电路'],
  'analog:M4':['门扉之启，王座之终','纷争啊，伐清湮途的悼惧','模拟电子技术 · 04 差分与多级放大'],
  'analog:M5':['走过安眠地的花丛','公民啊，倾听那汹涌潮声','模拟电子技术 · 05 频率响应'],
  'analog:M6':['因为太阳将要毁伤','英雄啊，点燃那最初的骄阳','模拟电子技术 · 06 功率放大电路'],
  'analog:M7':['走过安眠地的花丛','归程啊，莫向来时路回首','模拟电子技术 · 07 反馈放大电路'],
  'analog:M8':['走过安眠地的花丛','学者啊，于真理门前再会','模拟电子技术 · 08 信号运算与处理'],
  'analog:M9':['在黎明升起时坠落','黎明啊，执耀于全世之终','模拟电子技术 · 09 波形产生与变换'],
  'analog:M10':['成为昨日的明天','故事啊，完篇于初遇之时','模拟电子技术 · 10 直流电源与综合'],
  'analog:topology':['在黎明升起时坠落','识院啊，悠扬间评定今昔','模拟电子技术 · 组态自测'],
  'analog:oscillation':['于长夜重返大地','大墓啊，深藏轮回的秘密','模拟电子技术 · 振荡自测'],
  'prob:quick':['走过安眠地的花丛','行者啊，向冥河解缆起航','概率论 · 五题快练'],
  'mayuan:quick':['走过安眠地的花丛','学者啊，于真理门前再会','马原 · 五题快练'],
  'analog:sprint':['英雄未死之前','归风啊，席卷旧尘登云天','模拟电子技术 · 五题快练'],
  'analog:final':['因为太阳将要毁伤','英雄啊，将创世的凯歌奏响','模拟电子技术 · 期末真题卷'],
  'analog:amplifiers':['成为昨日的明天','星路长驰，穹宇远征','模拟电子技术 · 放大电路组态'],
  'analog:oscillators':['于长夜重返大地','烈阳啊，为迷途照明前路','模拟电子技术 · 振荡电路判振'],
  // 概率论 8 专题 + 9 套真题
  'prob:unit0':['门扉之启，王座之终','来路啊，请再度显映往履','概率论 · 事件与概率'],
  'prob:unit1':['走过安眠地的花丛','断梦啊，从夙世捎来启迪','概率论 · 一维随机变量'],
  'prob:unit2':['走过安眠地的花丛','纺锤啊，难纴岁月的经纬','概率论 · 二维随机变量'],
  'prob:unit3':['在黎明升起时坠落','星空啊，为纷乱千念濯洗','概率论 · 数字特征'],
  'prob:unit4':['成为昨日的明天','晨曦啊，再抚映遥远地平','概率论 · 大数定律与中心极限定理'],
  'prob:unit5':['在黎明升起时坠落','识院啊，悠扬间评定今昔','概率论 · 抽样分布'],
  'prob:unit6':['英雄未死之前','游子啊，审谛蜡板的印痕','概率论 · 参数估计'],
  'prob:unit7':['走过安眠地的花丛','争辩啊，代长矛分庭抗礼','概率论 · 假设检验'],
  'prob:paper0':['成为昨日的明天','纸页啊，镌留记忆的涟漪','概率论 · 2025–26 第一学期 A 卷'],
  'prob:paper1':['于长夜重返大地','烈阳啊，为迷途照明前路','概率论 · 2024–25 第二学期 B 卷'],
  'prob:paper2':['因为太阳将要毁伤','英雄啊，兑现那染血的冀望','概率论 · 2024–25 第一学期 A 卷'],
  'prob:paper3':['于长夜重返大地','重逢啊，笑泪相拥的约定','概率论 · 2023–24 第二学期 B 卷'],
  'prob:paper4':['成为昨日的明天','星路长驰，穹宇远征','概率论 · 2023–24 第一学期 B 卷'],
  'prob:paper5':['于长夜重返大地','诸神啊，奏响创世的凯歌','概率论 · 2022–23 第二学期期末卷'],
  'prob:paper6':['在黎明升起时坠落','书卷啊，可曾令锋刃回眸','概率论 · 2022–23 第一学期期末卷'],
  'prob:paper7':['成为昨日的明天','魔女的孤诣课题','概率论 · 2021–22 第二学期期末卷'],
  'prob:paper8':['成为昨日的明天','落英啊，残芳纷飞留归躅','概率论 · 2021–22 第一学期期末卷'],
  // 马原 8 章节 + 专项 + 5 套卷
  'mayuan:u0':['成为昨日的明天','晨曦啊，再抚映遥远地平','马原 · 导论'],
  'mayuan:u1':['门扉之启，王座之终','门扉啊，叩声仍激荡梦中','马原 · 第一章 世界的物质性及发展规律'],
  'mayuan:u2':['走过安眠地的花丛','学者啊，于真理门前再会','马原 · 第二章 实践与认识'],
  'mayuan:u3':['于长夜重返大地','大地啊，承载万物的苦难','马原 · 第三章 人类社会及其发展规律'],
  'mayuan:u4':['英雄未死之前','囚人啊，踏过日影见沧溟','马原 · 第四章 资本主义的本质及规律'],
  'mayuan:u5':['在黎明升起时坠落','金丝啊，请喻救世者谶语','马原 · 第五章 资本主义的发展及其趋势'],
  'mayuan:u6':['成为昨日的明天','星路长驰，穹宇远征','马原 · 第六章 社会主义的发展及其规律'],
  'mayuan:u7':['成为昨日的明天','故事啊，完篇于初遇之时','马原 · 第七章 共产主义与人类解放'],
  'mayuan:focus':['成为昨日的明天','纸页啊，镌留记忆的涟漪','马原 · 重点背诵 4.2.2 与 4.2.3'],
  'mayuan:balance':['于长夜重返大地','忆者啊，命途长河上溯洄','马原 · 均衡练习 20 题'],
  'mayuan:y25':['因为太阳将要毁伤','英雄啊，且握住那枚火种','马原 · 2025–26 期末卷'],
  'mayuan:y23':['因为太阳将要毁伤','英雄啊，点燃那最初的骄阳','马原 · 2023–24 期末卷'],
  'mayuan:y21':['因为太阳将要毁伤','英雄啊，将创世的凯歌奏响','马原 · 2021–22 期末卷'],
  'mayuan:y20':['于长夜重返大地','重逢啊，笑泪相拥的约定','马原 · 2020–21 期末卷'],
  'mayuan:y20b':['成为昨日的明天','落英啊，残芳纷飞留归躅','马原 · 2020 期末卷']
 }
 const CREST_SVG=`<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
  <defs>
   <linearGradient id="hsrG" x1="18" y1="10" x2="102" y2="112" gradientUnits="userSpaceOnUse">
    <stop offset="0%" stop-color="#fff8d8"/><stop offset="45%" stop-color="#f5d178"/><stop offset="100%" stop-color="#c38d38"/>
   </linearGradient>
   <linearGradient id="hsrG2" x1="60" y1="8" x2="60" y2="112" gradientUnits="userSpaceOnUse">
    <stop offset="0%" stop-color="#fffbe8"/><stop offset="100%" stop-color="#dfa94e"/>
   </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="46" stroke="url(#hsrG)" stroke-width="2.2" stroke-dasharray="198 18 54 18" opacity=".88"/>
  <circle cx="60" cy="60" r="39" stroke="url(#hsrG)" stroke-width="1.2" opacity=".62"/>
  <path d="M60 11L66 24L60 30L54 24Z" fill="url(#hsrG2)"/>
  <path d="M60 109L65 98L60 93L55 98Z" fill="url(#hsrG)"/>
  <path d="M12 60L25 54L30 60L25 66Z" fill="url(#hsrG)" opacity=".92"/>
  <path d="M108 60L95 54L90 60L95 66Z" fill="url(#hsrG)" opacity=".92"/>
  <path d="M28 45C35 28 54 21 71 25C58 29 48 39 45 53C38 50 32 48 28 45Z" fill="url(#hsrG2)" opacity=".92"/>
  <path d="M27 72C34 89 55 98 76 92C88 89 95 79 97 68C88 78 75 84 60 83C46 82 35 77 27 72Z" fill="url(#hsrG)"/>
  <path d="M93 44C87 34 78 27 67 24C79 31 85 43 84 56C89 52 92 48 93 44Z" fill="url(#hsrG)" opacity=".88"/>
  <path d="M60 33L66 54L87 60L66 66L60 87L54 66L33 60L54 54Z" fill="url(#hsrG2)"/>
  <circle cx="60" cy="60" r="9.5" fill="#1b1610" stroke="url(#hsrG2)" stroke-width="2.2"/>
  <circle cx="60" cy="60" r="4" fill="#fff7d6"/>
  <path d="M40 94L60 105L80 94L60 98Z" fill="url(#hsrG)" opacity=".9"/>
 </svg>`
 let activeOverlay=null,holdTimer=0,removeTimer=0,escapeKey=null
 function clearOverlay(){
  clearTimeout(holdTimer);clearTimeout(removeTimer)
  if(escapeKey)document.removeEventListener('keydown',escapeKey)
  if(activeOverlay){activeOverlay.remove();activeOverlay=null}
 }
 function hasCleared(k){
  try{return !!(JSON.parse(localStorage.getItem(CLEAR_KEY)||'{}')[k])}catch{return false}
 }
 function markCleared(k){
  try{
   const m=JSON.parse(localStorage.getItem(CLEAR_KEY)||'{}')
   m[k]=1;localStorage.setItem(CLEAR_KEY,JSON.stringify(m))
  }catch{}
 }
 const EXTRA_CLEAR=[
  ['门扉之启，王座之终','银辇啊，迅赴那黑色大地'],
  ['门扉之启，王座之终','晚星啊，莫让我长夜独卧'],
  ['门扉之启，王座之终','荒墟啊，可曾记旧日荣光'],
  ['门扉之启，王座之终','夜帷啊，轻遮那静默过往'],
  ['走过安眠地的花丛','花海啊，只为死之神垂怜'],
  ['走过安眠地的花丛','摇船啊，请载我横渡冥流'],
  ['在黎明升起时坠落','宝箱啊，兀自承装下前尘'],
  ['在黎明升起时坠落','诗者啊，从我处诉说天空'],
  ['因为太阳将要毁伤','英雄啊，回返那安宁的家乡'],
  ['英雄未死之前','流年啊，渡我漂游千百载'],
  ['英雄未死之前','初日啊，逐退群星与残月'],
  ['英雄未死之前','花醴啊，盈满空心的树干'],
  ['于长夜重返大地','长夜啊，先于黎明前到来'],
  ['于长夜重返大地','归途啊，近在咫尺难抵达'],
  ['成为昨日的明天','银辇啊，挽别那人间史诗'],
  ['成为昨日的明天','英雄啊，归以凡身向侵晨']
 ]
 function showMissionClear(opts){
  const spec=typeof opts==='string'?{id:opts}:(opts||{})
  const pm=spec.id&&spec.id.match(/^prob:paper(\d+)$/)
  const preset=(spec.id&&MISSION_CATALOG[spec.id])||(pm?EXTRA_CLEAR[+pm[1]%EXTRA_CLEAR.length]:null)
  const act=spec.act||(preset?preset[0]:'成为昨日的明天')
  const title=spec.title||(preset?preset[1]:'故事啊，完篇于初遇之时')
  const sub=spec.sub!==undefined?spec.sub:(preset&&preset[2]?preset[2]:'')
  // Only an actual completion earns credit. Preview and replay never change progress.
  if(!spec.force){
   if(spec.id&&hasCleared(spec.id)&&!spec.repeat)return false
   if(spec.id)markCleared(spec.id)
   window.dispatchEvent(new Event('study:progress'))
  }
  if(document.body.classList.contains('plain'))return false
  clearOverlay()
  const el=document.createElement('div')
  el.className='hsr-clear'
  el.setAttribute('role','status')
  el.setAttribute('aria-live','polite')
  const count=matchMedia('(prefers-reduced-motion: reduce)').matches?0:innerWidth<=840?7:14
  const motes=Array.from({length:count},(_,i)=>{
   const x=18+((i*37)%64),y=12+((i*53)%76),sz=i%4===0?6:2.5+(i%3)*1.3
   const dx=((i%2?1:-1)*(6+(i*5)%14))+'px',dy=(-16-((i*7)%24))+'px'
   const del=(0.15+(i%7)*0.22).toFixed(2)+'s',dur=(3.0+(i%5)*0.35).toFixed(2)+'s'
   return `<i class="hsr-mote${i%4===0?' star':''}" style="left:${x}%;top:${y}%;width:${sz}px;height:${sz}px;--dx:${dx};--dy:${dy};--del:${del};--dur:${dur}"></i>`
  }).join('')
  el.innerHTML=`<div class="hsr-clear-stage">
   <div class="hsr-clear-glow" aria-hidden="true"></div>
   <div class="hsr-motes" aria-hidden="true">${motes}</div>
   <div class="hsr-clear-crest">${CREST_SVG}</div>
   <div class="hsr-clear-line" aria-hidden="true"><span class="hsr-clear-tip l"></span><span class="hsr-clear-node"></span><span class="hsr-clear-tip r"></span></div>
   <div class="hsr-clear-act"></div>
   <div class="hsr-clear-title"></div>
   <div class="hsr-clear-done">完成</div>
   ${sub?'<div class="hsr-clear-sub"></div>':''}
  </div>`
  el.querySelector('.hsr-clear-act').textContent=act
  el.querySelector('.hsr-clear-title').textContent=title
  if(sub)el.querySelector('.hsr-clear-sub').textContent=sub
  document.body.append(el)
  activeOverlay=el
  function dismiss(){
   if(activeOverlay!==el)return
   clearTimeout(holdTimer);clearTimeout(removeTimer)
   document.removeEventListener('keydown',onKey)
   el.classList.add('out')
   removeTimer=setTimeout(()=>{if(activeOverlay===el){el.remove();activeOverlay=null}},760)
  }
  el.addEventListener('click',dismiss)
  const onKey=escapeKey=e=>{if(e.key==='Escape'){dismiss();document.removeEventListener('keydown',onKey)}}
  document.addEventListener('keydown',onKey)
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('show')))
  // 约 1.1s 渐显完成 + 保持 3 秒 = 4.1s 后自动淡出关闭
  holdTimer=setTimeout(()=>{document.removeEventListener('keydown',onKey);dismiss()},4100)
  return true
 }
 window.missionCatalog=MISSION_CATALOG
 syncAppearance()
 window.showMissionClear=showMissionClear
 window.dispatchEvent(new Event('study:room'))
})()
