(() => {
  "use strict";

  const STORE_KEY = "growth-studio-workspace-v3";
  let loadWarning = false;
  const ROLE_DATA = [
    { id:"lead",name:"项目负责人",title:"项目经理 / 增长负责人",icon:"◈",color:"#43835c",goal:"把目标、资源、节奏和责任人对齐。确保每个环节有输入、有产出、有验收，不让“拍完了”变成项目终点。",skills:["目标拆解","排期与依赖","预算边界","跨岗评审","风险升级"],tools:["brief","unit-economics","experiment-board","retro"],tasks:["建立单品项目简报、成功指标和基准口径","确认首轮预算上限、审批链路和异常处置人","按周组织创意评审、上线检查与复盘决策"],metrics:["按期交付率","阶段阻塞时长","预算偏差","有效实验数"],profile:"适合：小团队负责人、品牌增长经理、项目owner。每天先看阻塞项和风险，再看素材数量。每次评审都以事实、样本和已定义目标为依据；涉及投放花费、对外承诺和敏感类目时，必须由授权负责人审批。"},
    { id:"product",name:"商品策略",title:"商品运营 / 产品营销",icon:"▧",color:"#9a76c3",goal:"把商品信息变成真实可信、画面可证明、供给能兑现的购买理由。",skills:["商品事实卡","卖点证据链","用户评价归纳","规格与供给核验","商品页一致性"],tools:["product-card","voice-mining","unit-economics","landing-audit"],tasks:["整理参数、价格、适用范围、限制条件与售后政策","用评价、咨询和售后记录找到真实高频疑问","把每个主张匹配到证据、镜头和落地页信息"],metrics:["商品信息差错数","页面信息一致率","素材关联退款率","库存可售天数"],profile:"商品策略不是给商品编一个“万能理由”，而是选出某一类用户确实在意、团队能证明且供应链可以持续兑现的一项价值。参数写清来源和版本；评价引用要真实、获得必要授权，且不能把个例伪装成普遍效果。"},
    { id:"research",name:"用户研究",title:"用户研究 / 洞察",icon:"⌕",color:"#d39c5c",goal:"用可追溯的用户语言，回答“谁在什么情况下，为什么会关心这个商品”。",skills:["访谈提纲","评价编码","场景地图","异议归因","洞察到假设"],tools:["voice-mining","audience-map","objection-map","experiment-board"],tasks:["从公开合规来源整理咨询、评价、搜索词和退货原因","将用户原话按场景、任务、顾虑、期望和证据编码","把洞察转成能在视频中验证的创意假设"],metrics:["洞察证据来源数","高频问题覆盖率","访谈/样本可追溯率","被验证假设数"],profile:"先区分事实和解释：用户原话是证据，团队关于原因的猜测是假设。记录样本来源、日期、上下文和偏差。避免收集不必要的个人信息；去标识化后再归纳，不推断敏感属性。"},
    { id:"creative",name:"创意策划",title:"创意策略 / 编导策划",icon:"✳",color:"#5b91a8",goal:"把用户洞察转成一条视频能讲清楚的单一主张、结构和镜头证据。",skills:["创意角度矩阵","开场设计","信息排序","脚本结构","可测试变量"],tools:["angle-matrix","hook-lab","script-builder","objection-map"],tasks:["为同一卖点提出互不重复的创意假设","写出前3秒开场、演示动作、证据和限制条件","把口播、字幕、道具、镜头和变体写进分镜"],metrics:["脚本过审率","开场留存","有效创意角度数","返工率"],profile:"好创意不靠编造冲突，而是让对的人在真实场景里快速理解价值。先写假设再写台词；一条素材优先讲透一个购买理由。对照版本每次只改一个主要变量，让结果可解释。"},
    { id:"director",name:"导演制片",title:"导演 / 制片 / 场务",icon:"◉",color:"#c77986",goal:"把脚本转成可执行拍摄计划，让人员、场地、道具、授权、时间和镜头顺序都准备到位。",skills:["拍摄统筹","分镜拆解","现场调度","拍摄通告","素材交接"],tools:["storyboard","shot-list","shoot-plan","production-call"],tasks:["按场景、演员、道具和光线条件排拍摄日程","提前准备拍摄通告、镜头表、场地和授权文件","按镜头清单检查素材覆盖、备份与交接"],metrics:["计划镜头完成率","单条素材拍摄时长","漏拍补拍率","素材交接完整率"],profile:"导演制片要把“临场再想”变成可预演、可检查的镜头计划。逐一确认谁有最终决策权、谁持有授权文件、每个场景何时可用、产品哪个版本上镜。预留环境变化、设备故障和补拍缓冲。"},
    { id:"shooter",name:"拍摄摄影",title:"摄影 / 灯光 / 录音",icon:"▣",color:"#6f94ce",goal:"拍到曝光、构图、焦点、声音稳定的真实素材，并完整记录必要的测试过程。",skills:["手机/相机设置","布光与构图","产品特写","清晰收音","媒体备份"],tools:["shoot-plan","shot-list","asset-library","caption-studio"],tasks:["逐镜头检查画面比例、焦点、曝光、反光和背景","分开录制口播与环境声，现场监听并重录问题段","按镜头编号回看、双份备份并附交接说明"],metrics:["可用素材比例","焦点/声音问题率","关键证据镜头覆盖率","现场补拍率"],profile:"设备再好，也要先保证画面讲得清。拍前锁定帧率、分辨率、白平衡、曝光和收音；产品关键纹理用近景但留出字幕空间。拍摄“效果”类内容时保留完整条件与操作过程，避免镜头暗示与实际不符。"},
    { id:"editor",name:"剪辑包装",title:"剪辑 / 后期 / 动态包装",icon:"▤",color:"#8d7dc0",goal:"让观众不依赖猜测就看懂场景、产品动作、证据、适用范围和下一步。",skills:["粗剪与节奏","字幕可读性","声音混音","版本管理","平台导出"],tools:["script-builder","caption-studio","safety-review","asset-library"],tasks:["先按信息逻辑粗剪，再做节奏、字幕、音效和包装","检查字幕安全区、手机端可读性、音乐授权和口播事实","为每个变体标注唯一差异、版本号和导出参数"],metrics:["首轮过审率","字幕/事实错误数","剪辑返工时长","版本追溯率"],profile:"剪辑的优先级是理解与可信，而不是转场数量。重要主张不能只藏在口播里；字幕需对比充足、停留够读。不得剪去影响演示真实性的步骤。母版、工程文件、音乐来源、字幕和输出版本分开归档。"},
    { id:"compliance",name:"内容审核",title:"合规 / 品牌审核",icon:"◇",color:"#d17861",goal:"在投放前发现事实、权利、隐私、类目和平台规则风险，并留存可审查记录。",skills:["事实核验","广告宣称审查","素材授权","隐私保护","发布签核"],tools:["safety-review","claim-library","asset-library","landing-audit"],tasks:["逐条核验字幕、口播、画面、标题和落地页主张","检查肖像、音乐、商标、UGC和拍摄场地授权范围","按市场、平台、类目和版本记录审核结论及修改要求"],metrics:["上线后违规率","审核覆盖率","证据归档完整率","整改关闭时间"],profile:"审核工具仅用于辅助发现文字风险，不能替代法律、平台或行业专业审核。风险结论必须结合产品类别、投放地区、实际证据、使用场景和平台最新规则。遇到医疗健康、食品、化妆品、金融等敏感领域，升级给有资质的审核人。"},
    { id:"media",name:"广告投放",title:"媒介投放 / 广告优化",icon:"↗",color:"#4f9a89",goal:"围绕业务允许的成本边界，搭建对照测试、稳定监控和可追溯预算变更。",skills:["账户结构","受众与版位","事件与归因","预算节奏","实验设计"],tools:["unit-economics","utm-builder","budget-planner","experiment-board"],tasks:["确认账户权限、目标事件、归因窗口和转化回传","按已审批上限建立测试计划和异常告警机制","记录预算、定向、出价和版位每次重要变更"],metrics:["有效CPA","贡献毛利ROAS","预算偏差","新客/退款质量"],profile:"先算可承受获客成本，再启动测试；不要把平台显示的归因收入直接当作净利润。平台后台字段、归因窗口和投放能力各异，操作时按当前账户界面与审批权限执行。禁止无授权改预算、绕过审核或导出不必要的个人数据。"},
    { id:"analyst",name:"数据分析",title:"增长分析 / BI",icon:"⌁",color:"#83a25b",goal:"统一事件和口径，拆解视频→点击→商品页→成交→退款的完整漏斗，区分观察与因果。",skills:["指标口径","漏斗分析","实验判断","成本核算","复盘表达"],tools:["metrics","creative-score","experiment-board","retro"],tasks:["核验报表时区、事件、归因窗口、去重与成本口径","监控漏斗分段与素材版本，标记样本限制和异常","写出证据、解释、决策、负责人和验证日期"],metrics:["口径一致率","复盘行动完成率","实验结论可复现性","净贡献指标"],profile:"相关性不等于因果。样本量太小、投放时段不同、受众重叠或库存缺货都可能误导比较。预先写明主指标、保护指标和观察窗口；“证据不足”也是有效结论，不要为了汇报挑选窗口。"},
    { id:"service",name:"客服与用户体验",title:"客服 / 社群 / 用户体验",icon:"♡",color:"#d58b7a",goal:"把真实异议反馈给创意和商品团队，并确保视频承诺和实际咨询、交付、售后一致。",skills:["问题分类","服务话术","评论运营","退款原因","闭环反馈"],tools:["voice-mining","objection-map","claim-library","retro"],tasks:["按产品、尺寸、场景、价格、配送、使用和售后归类咨询","将重复出现的问题反馈到脚本、商品详情和FAQ","监控发布评论、客服承接、退款与客诉并升级异常"],metrics:["问题响应时长","重复咨询率","视频相关退款率","服务升级关闭率"],profile:"客服信息是洞察来源，不是可随意公开的素材。对话、订单、联系方式等必须去标识化并遵守隐私规则。不要承诺库存、效果、优惠或售后政策中未被批准的内容。"},
  ];

  const TOOLS = [
    {id:"brief",name:"项目启动简报",icon:"▣",group:"项目策略",roles:["lead"],desc:"把目标、商品、人群、成本、预算和审批人统一在一张可导出的项目简报里。",time:"8–12 分钟",output:"一页项目定义",kind:"form"},
    {id:"product-card",name:"商品事实与证据卡",icon:"◇",group:"商品研究",roles:["product","compliance"],desc:"记录商品参数来源、允许表述、限制条件和可拍摄证据，减少脚本与实物不一致。",time:"15–25 分钟",output:"可核查的事实底稿",kind:"form"},
    {id:"unit-economics",name:"单品经济模型",icon:"¥",group:"项目策略",roles:["lead","product","media"],desc:"将售价、折扣、成本、履约、退款和广告前贡献合并，估算目标CPA和保本ROAS。",time:"5–10 分钟",output:"单位经济与成本边界",kind:"form"},
    {id:"voice-mining",name:"用户原话归纳器",icon:"⌕",group:"用户研究",roles:["product","research","service"],desc:"在本机整理脱敏后的评价/客服原话，按场景、任务、顾虑、期待和证据编码。",time:"10–20 分钟",output:"主题与原话证据",kind:"form"},
    {id:"audience-map",name:"人群与场景画布",icon:"◎",group:"用户研究",roles:["research","creative"],desc:"明确优先用户、购买任务、触发情境、未满足需求、购买阻力与排除范围。",time:"8–15 分钟",output:"优先人群和可拍场景",kind:"form"},
    {id:"objection-map",name:"购买异议地图",icon:"？",group:"创意策划",roles:["research","creative","service"],desc:"把顾虑关联到可信回答、所需证据、镜头形式和应该放置的页面信息。",time:"8–15 分钟",output:"异议—证据—表达清单",kind:"form"},
    {id:"angle-matrix",name:"创意角度矩阵",icon:"✳",group:"创意策划",roles:["creative"],desc:"生成彼此不同的内容假设，逐一标记受众、信息点、证明方式和测试变量。",time:"10–15 分钟",output:"创意假设矩阵",kind:"form"},
    {id:"hook-lab",name:"开场实验室",icon:"↗",group:"创意策划",roles:["creative"],desc:"围绕场景提问、动作演示、细节特写、选择指南和疑问解答，生成可改写的开场草稿。",time:"5–8 分钟",output:"不同角度的开场草稿",kind:"form"},
    {id:"script-builder",name:"短视频脚本工作台",icon:"✎",group:"创意策划",roles:["creative","editor"],desc:"按秒点生成脚本骨架，将旁白、画面、字幕、声音、证据与限制条件放在一张表里。",time:"12–20 分钟",output:"可拍摄脚本初稿",kind:"form"},
    {id:"storyboard",name:"分镜与画面调度",icon:"▦",group:"拍摄制片",roles:["director"],desc:"把脚本拆成景别、机位、动作、声音、道具、场景和注意事项，并导出分镜单。",time:"10–20 分钟",output:"拍摄分镜表",kind:"form"},
    {id:"shot-list",name:"镜头覆盖清单",icon:"☷",group:"拍摄制片",roles:["director","shooter"],desc:"按镜头确认全景、中景、细节、手部动作、证据过程、规格标签与环境声覆盖。",time:"8–12 分钟",output:"现场勾选清单",kind:"form"},
    {id:"shoot-plan",name:"拍摄日程与设备检查",icon:"◷",group:"拍摄制片",roles:["director","shooter"],desc:"规划设备、收音、布光、电量、卡容量、拍摄缓冲、双份备份和素材交接。",time:"8–12 分钟",output:"可执行拍摄计划",kind:"form"},
    {id:"production-call",name:"拍摄通告生成器",icon:"▤",group:"拍摄制片",roles:["director"],desc:"整理拍摄日期、集合地点、人员联络、通告、场景顺序、交通、授权及安全提醒。",time:"10 分钟",output:"拍摄通告",kind:"form"},
    {id:"caption-studio",name:"字幕与口播整理",icon:"T",group:"剪辑包装",roles:["shooter","editor"],desc:"整理口播断句、屏幕字幕、静音可读信息和字幕自检项目；不上传语音到第三方。",time:"6–12 分钟",output:"字幕分行及剪辑检查",kind:"form"},
    {id:"safety-review",name:"广告文案风险预检",icon:"✓",group:"审核风控",roles:["compliance","editor"],desc:"扫描疑似绝对化、保证性、未证实功效等字词，输出人工核对清单。不是法律结论。",time:"3–5 分钟",output:"疑点提示与人工核查项",kind:"form"},
    {id:"claim-library",name:"宣传主张证据台账",icon:"▧",group:"审核风控",roles:["compliance","service"],desc:"记录主张原文、证据类型、适用范围、责任人、审核状态和复核日期。",time:"5–10 分钟",output:"证据可追溯的审核记录",kind:"table"},
    {id:"landing-audit",name:"商品页承接检查",icon:"⌑",group:"发布上线",roles:["product","compliance"],desc:"核对视频承诺、价格规格、库存、配送、退换货、商品链接与客服话术。",time:"5–8 分钟",output:"上线前商品页核验单",kind:"check"},
    {id:"utm-builder",name:"投放追踪参数生成",icon:"⌗",group:"发布上线",roles:["media"],desc:"生成UTM追踪链接并检查必填字段；不触碰平台账户，不读取访问者数据。",time:"2–4 分钟",output:"可复制的追踪链接",kind:"form"},
    {id:"budget-planner",name:"预算与节奏规划",icon:"◷",group:"广告投放",roles:["lead","media"],desc:"按已批准总额拆分测试组预算和观察窗口，明确每日上限与停止规则。",time:"4–8 分钟",output:"预算试算表",kind:"form"},
    {id:"metrics",name:"投放漏斗计算器",icon:"⌁",group:"数据复盘",roles:["analyst"],desc:"计算CTR、点击成本、转化率、CPA、ROAS及简化贡献，并指出口径边界。",time:"3–6 分钟",output:"漏斗指标和诊断提示",kind:"form"},
    {id:"creative-score",name:"素材结构化评审",icon:"◈",group:"数据复盘",roles:["analyst","creative"],desc:"用统一评分卡评审开场相关性、单一卖点、演示、证据、可读性和下一步。",time:"5–8 分钟",output:"带理由的创意评分",kind:"form"},
    {id:"experiment-board",name:"素材 A/B 实验板",icon:"⇄",group:"数据复盘",roles:["lead","research","media","analyst"],desc:"记录假设、对照、唯一变量、主指标、保护指标、预算、窗口、样本限制和决定。",time:"8–12 分钟",output:"可复盘的实验计划",kind:"form"},
    {id:"retro",name:"复盘与下一轮决策",icon:"↺",group:"数据复盘",roles:["lead","analyst","service"],desc:"用“观察—解释—决策—负责人—期限”结构写复盘，避免把猜测当结论。",time:"10–15 分钟",output:"复盘记录和行动项",kind:"form"},
    {id:"asset-library",name:"素材资产台账",icon:"▤",group:"资产管理",roles:["product","director","shooter","editor","compliance"],desc:"记录素材版本、来源、授权、审核、存储位置、可复用范围和失效日期。",time:"持续更新",output:"本地素材索引",kind:"asset"},
  ];

  const WORKFLOW = [
    {phase:"阶段一 · 对齐目标",title:"建立项目边界与成本底线",duration:"0.5–1 天",owner:"项目负责人 · 商品策略",tools:["brief","unit-economics"],goal:"确定这轮项目服务哪个业务目标，允许投入多少，满足什么条件才继续。",inputs:["确认商品SKU、当前售价、库存和发货能力","查看近28天同商品/同渠道的基准数据（注明时区、归因和事件口径）","找到账户负责人、内容审核人、预算审批人和客服接口"],steps:["创建项目卡片，写清项目代号、负责人、协作人、商品SKU、销售地区与投放平台。","只选一个主目标（例如支付订单或有效线索），同时选择1–2个保护指标（退款率、客诉、毛利等）。","记录基准：素材版本、投放窗口、流量来源、展示/点击/转化事件及归因窗口；缺失就标记“无基准”，不猜数。","把售价、优惠、货品成本、佣金、物流、包装、预计退款损耗逐项填入单位经济表，检查公式和币种。","由预算审批人设定单次测试总额、每日上限、异常升级阈值与停止权限。","将关键限制（库存、禁用表述、产品版本、授权、不得触碰的账户设置）写在项目卡片顶部。"],deliverable:"项目启动简报、预算与单位经济底稿、负责人矩阵。",pitfall:"用播放量代替商业目标；把销售额当利润；启动后才发现库存或审批人不明确。",gate:"项目目标、主指标、保护指标、预算、负责人和风险升级人全部明确，才能进入商品研究。",checks:["唯一主目标与事件口径已写明","财务/经营负责人已复核单位经济假设","预算审批人、停止权限和升级联系人已指定","商品SKU、当前供给能力与风险边界已记录"]},
    {phase:"阶段二 · 商品与用户",title:"核实商品事实，找真实需求",duration:"1–2 天",owner:"商品策略 · 用户研究 · 客服",tools:["product-card","voice-mining","audience-map","objection-map"],goal:"找到一个用户确实关心、商品确实能解决、素材确实能够演示的价值点。",inputs:["现行商品详情、包装标签、说明书、参数来源和售价","去标识化的评价、客服问题、售后原因和搜索词（按权限访问）","实际在售版本、库存、配送和退换货规则"],steps:["先抄录事实，不写营销语：规格、材质、适配型号、使用方法、保养方式、限制与售后；每项都贴证据来源和版本。","从至少两个不同来源整理问题（如客服高频咨询与已审核评价主题），给每条记录标注日期、来源、上下文；删除姓名、账号、订单号、电话等个人信息。","将原话分成：触发场景、想完成的任务、当前替代办法、顾虑、选择标准、购买后反馈；同义项归并但保留原始脱敏摘录。","画出优先人群：他们在什么情境下遇到什么问题、现在怎么解决、何时会考虑商品；明确不适用人群。","挑出最多3个候选购买理由，每个都填写“主张—证据—镜头表现—适用范围—证据缺口”。","核对SKU、售卖规格、价格、赠品、优惠、库存、时效、质保和视频中的实物完全一致。"],deliverable:"商品事实卡、脱敏问题库、人群场景画布、异议地图。",pitfall:"将一个评价夸大为普遍效果；把推测的痛点说成用户原话；把未验证的供应商参数当商品事实。",gate:"至少一个候选卖点有可审查的证据和真实使用场景；若没有，回到商品策略，不进入拍摄。",checks:["所有主张能追溯到商品版本和证据来源","用户样本已去标识化且注明来源与局限","优先场景、购买理由与不适用条件已写清","价格、库存、履约、售后信息由商品负责人复核"]},
    {phase:"阶段三 · 创意与制作准备",title:"写创意假设、脚本和可执行分镜",duration:"1–2 天",owner:"创意策划 · 导演制片 · 审核",tools:["angle-matrix","hook-lab","script-builder","storyboard","shot-list","production-call"],goal:"把一个购买理由写成任何执行同事都能照着拍、审、剪的版本。",inputs:["已签核商品事实和适用范围","优先用户、实际问题和已确定主卖点","平台画幅、安全区、片长、链接形式等当前规格"],steps:["先写可验证假设：对谁、哪种表达、相对什么对照、预期影响哪个主指标。不要把“做得更好看”当测试假设。","围绕同一个主卖点提出至少3个不同开场角度：用户场景、动作演示、购买疑问；每条都写清楚受众与理由。","选定唯一主线，按“开场—情境—产品动作—证据—适用条件—下一步”填脚本；每一段标注预计秒数。","把每句口播对应到画面、镜头景别、字幕、声音、道具和素材来源。需要展示的证据必须安排镜头，不以口播代替证据。","将参数、对比、效果、优惠、评价、认证等内容逐条送审；删改或补证据后标记版本号和审核人。","为拍摄拆镜头：全景建立场景、中景交代动作、近景展示关键细节、连续镜头呈现操作、规格/限制说明、CTA。","制作拍摄通告：集合时间、地点、联系人、角色、服装、道具、设备、备选方案、授权状态、休息与场地要求。"],deliverable:"创意假设表、3个开场、定稿脚本、分镜/镜头单、审核记录和拍摄通告。",pitfall:"一个视频塞入多个利益点；测试组同时改开场、人群和优惠，结果无法归因；脚本承诺超出商品证据。",gate:"脚本画面可执行；关键主张有责任人签核；授权、场地、人员、商品版本和拍摄时间已确认。",checks:["本条只有一个主购买理由并有对应用户场景","脚本每项主张有证据，限制条件已写","对照版本、唯一变量和主指标已设定","分镜、道具、人员、授权和拍摄通告已核对"]},
    {phase:"阶段四 · 拍摄与后期",title:"现场拍摄、备份、粗剪与版本管理",duration:"0.5–2 天",owner:"导演制片 · 摄影录音 · 剪辑",tools:["shoot-plan","shot-list","caption-studio","asset-library"],goal:"获得可追溯、够覆盖、真实可信的画面素材并输出可审核母版。",inputs:["最终脚本、镜头单、拍摄通告和已批准道具/场景","具备权限且在有效期内的肖像、音乐、场地、品牌等授权","设备检查表、备用电池/存储卡和安全备份空间"],steps:["开拍前确认产品SKU、包装、清洁状态和零件齐全；对照脚本复核画面中任何可读文字与价格信息。","设备设定统一：竖屏9:16或平台指定画幅、帧率、分辨率、白平衡、曝光；录一段测试画面和环境声，当场回放确认。","按通告中的场景顺序拍，场景变更前拍一条空镜/环境声；演员身份、衣着、手部连续性和道具位置保持可剪接。","演示按真实使用流程连续拍一次，再补近景、全景和必要反应镜头；涉及对比或测试时记录条件、计时、测量工具与完整过程。","每完成一组镜头，在镜头单标记可用/需补拍并写原因。现场负责人确认关键证据镜头齐全后再撤场。","将卡内原始素材复制到两个独立位置，核对文件数量和抽样播放；只在确认双份备份后格式化介质。","剪辑先做信息顺序粗剪，再处理节奏、字幕、颜色、声音和音乐；字幕对比清晰、避开平台界面，关键事实有可读停留时间。","按规则命名脚本、工程、母版、审核版、投放版；登记修改、授权、音乐来源、导出比例、分辨率和文件哈希/位置。"],deliverable:"双份原始素材备份、剪辑工程、审阅版、版本记录、音乐与授权索引。",pitfall:"只存在一份素材；漏拍关键演示；反复转码丢失画质；用剪辑省略制造不真实结果；使用个人账号下载且无商业授权的音乐。",gate:"镜头覆盖完整、工程可打开、事实与授权能追溯、手机端字幕/声音可用，才能提交上线审核。",checks:["所有证据镜头已拍齐并完成场记","原片双位置备份且回放抽查通过","母版字幕、音频、安全区和平台规格已复核","素材版本、音乐来源和授权信息可追溯"]},
    {phase:"阶段五 · 审核与发布",title:"审文案、查权利、验链路再发布",duration:"0.5 天",owner:"审核 · 商品策略 · 投放",tools:["safety-review","claim-library","landing-audit","utm-builder"],goal:"用户看到的内容与实际商品、下单页面和服务能力一致，并留下审批记录。",inputs:["最终发布版本及所有叠字、标题、封面、配音和音乐","宣传主张证据台账、肖像/音乐/场地/素材授权","商品页、优惠规则、库存、客服与履约状态"],steps:["审核人逐帧/逐句核实主张：原文是什么、证据在哪里、能否支持该场景、是否需要限制条件和有效期。","检查绝对化、保证性、比较性、健康功效、认证背书、价格优惠、用户证言等高风险表达；由适用专业审核人按市场、类别与平台规则作最终判断。","确认每个可识别人物、声音、音乐、场地、商标、UGC和第三方素材都有足够授权；保存授权对象、媒介、用途、地区、期限和撤回条件。","移动端从视频CTA走一次真实用户路径：链接可开、SKU正确、选项可选、价格/优惠可理解、库存可售、配送退换货信息能找到。","校验像素/转化事件、UTM大小写和命名规则（若平台允许）；测试链接不含不应公开的个人信息或内部凭证。","填完签核单：文件版本、校验人、修改记录、审核时间、平台/地区、可发布渠道与有效期限。","发布后由指定同事复核实际展示、评论、声音、字幕、商品卡和客服承接；发现错误立即按预案暂停并升级。"],deliverable:"签核版视频、审核与授权证据、已验证链接、上线后巡检记录。",pitfall:"预览版过审但最终导出未复核；优惠已过期；页面售罄；剪辑/封面新增了审核未覆盖的主张。",gate:"视频版本哈希或版本号匹配审核记录；内容、权利、页面、库存和投放设置均有对应负责人确认。",checks:["最终导出版本与签核版本号/文件一致","内容主张、授权、类目和平台规则已按要求复核","商品页、价格、库存、配送和售后移动端核验通过","追踪链接和转化事件已测试且负责人批准发布"]},
    {phase:"阶段六 · 测试与监控",title:"小额验证假设，按预案观察",duration:"按预设窗口",owner:"投放 · 数据分析 · 项目负责人",tools:["unit-economics","budget-planner","experiment-board","metrics"],goal:"用合规且受控的方式判断假设是否值得继续，而非凭偶然波动追预算。",inputs:["已经审批的素材、账户目标和最高预算","已核验的归因事件、数据时区、主指标与保护指标","明确的监控值班人、异常联系链和停止权限"],steps:["在实验板登记假设、对照/变体、单一变化、主指标、保护指标、归因窗、预定样本/观察期与预算上限。","由有权限的投放负责人核对广告目标、账户/像素、商品链接、地域、人群、版位、日预算、开始/结束时间和限制条件。","先检查平台审核状态和追踪事件，再以已批准的小额测试计划启动；任何加预算必须经过授权流程。","按排班观察花费、审核、链接、库存、异常反馈、归因事件和保护指标；重要变更写入日志并注明时间。","若触发超预算、页面失效、错误承诺、客诉异常或追踪故障，按预先约定由有权限人员暂停并通知负责人，不等待日报。","到预定窗口导出同一时区、同一归因口径数据；检查缺失、重复、延迟、异常尖峰和版本混淆。","样本不足、库存变化、外部促销等干扰明显时，结论记为“暂不判断”，不是自动加预算或宣布赢家。"],deliverable:"实验登记、投放变更日志、每日监控记录、统一口径数据快照。",pitfall:"把点击归因订单当成增量订单；数据窗口不一致；预算频繁改动却不记；只看ROAS不看退款和毛利。",gate:"结论必须同时注明主指标、保护指标、窗口、预算、样本限制和数据来源。",checks:["投放预算、事件、素材、链接和权限已由负责人复核","日报数据同一时区/窗口/归因口径并记录变更","异常暂停标准、当班人和升级联系人明确","样本成熟度与保护指标满足预定决策规则"]},
    {phase:"阶段七 · 复盘与规模化",title:"诊断漏斗、形成动作、沉淀素材",duration:"1–2 小时 / 轮",owner:"数据分析 · 项目负责人 · 全体岗位",tools:["metrics","creative-score","retro","asset-library"],goal:"回答下一轮应该保留什么、修改什么、暂停什么，以及为什么。",inputs:["投放平台同口径导出、站内订单/退款/毛利信息（按授权）","各版本脚本、素材、审核、投放设置和变更日志","客服问题、页面行为、库存和促销等同期背景"],steps:["先写事实清单：曝光/有效播放、前段留存、点击、商品页事件、订单、退款、花费、贡献毛利；每个字段写分母、窗口和来源。","按漏斗定位最大断点：看不下去查开场/画面；看完不点查利益点/CTA；点进不买查商品页/价格/信任/库存；买了又退查期望管理/商品体验/履约。","对每个问题区分事实、假设、可验证证据与替代解释；避免把“受众不对”“算法不行”当没有证据的结论。","用相同标准回看创意评分：人群相关性、首屏清晰度、单一利益点、产品动作、证据质量、阅读速度、商品页承接。","选择一项最有证据的改动，写下一轮实验；保留原对照，明确负责人、预算审批、观察窗口和停止条件。","将素材原片、工程、字幕、主张证据、授权、审核、性能、失效日期存入资产台账；权限和保留期限遵循组织政策。","组织复盘：15分钟事实和异常，20分钟漏斗诊断，15分钟决策，最后逐项确认负责人、交付日期与下一次检查。"],deliverable:"一页复盘、明确的下一轮实验、已归档素材、带负责人的行动清单。",pitfall:"只挑有利时间窗；忘记成本与退款；把小样本巧合推广为普遍规律；素材授权失效后仍复用。",gate:"每个行动项有负责人、期限和验证指标；结论可追溯至同口径数据，才能进入下一轮。",checks:["展示/观看/点击/页面/成交/退款贡献的口径和来源齐全","事实、假设、替代解释和样本局限已区分","下一轮单一变量、对照和保护指标已登记","素材、授权、审核、结论和行动负责人已归档"]},
  ];

  const FIELD_GUIDE = [
    {label:"60 分钟立项会怎么开",blocks:[["00–05 分钟｜先界定边界","项目负责人把商品SKU、地区、平台、预计上线日写在同一张卡上。确认这次只验证一个主目标；若目标无法在现有数据里测量，先补追踪，不先拍。"],["05–15 分钟｜统一成功定义","让每个人各自说出“成功是什么”，将模糊意见改成事件和口径。例如把“表现好”改为“指定归因窗内的支付订单CPA不高于财务确认的边界，同时退款和客诉不恶化”。没有历史数据时写“建立基线”，不要编行业基准。"],["15–30 分钟｜核成本、别只看销售额","商品/财务逐项找实际来源：售价与优惠用当前商品页；成本用成本表；佣金、履约、售后损耗用实际结算和订单记录。缺字段标黄并指定补数人，不拿估计值伪装实际。"],["30–45 分钟｜写预算和风险规则","授权投放人确认账户允许的预算范围和监控人。明确谁能暂停、谁能批准追加、发生错链/超预算/投诉由谁处理。没有授权的同事只记录建议，不操作账户。"],["45–60 分钟｜逐项读回并签收","负责人逐行读回目标、口径、预算、限制和负责人；每位负责人确认一项本人负责的交付。会议结束把链接、版本和下次检查时间发到团队已有的权限空间。"]],example:"主目标：支付订单；保护指标：退款率、每单贡献；主张：待事实核验；首测额度：填写已批金额；停止权：填写真实姓名/岗位；复盘日期：填写日期。所有数字都必须来自项目实际数据，示例仅展示格式。",handoff:"把项目简报、成本来源、账户审批记录和风险联系人交给商品策略与用户研究；确认接受人看得到文件。"},
    {label:"一个工作日内完成商品与用户核验",blocks:[["第 1 轮｜20 分钟：冻结商品版本","打开当前销售中的商品页、包装和说明书。把SKU/版本/日期记在事实卡顶部；截图或登记版本位置。遇到详情页与实物不一致，先标阻塞，不能挑一个对创意有利的版本。"],["第 2 轮｜30–60 分钟：取样而不是凭记忆","在权限允许的客服/评论/售后来源中，取最近且与当前SKU相关的一组样本。记录来源、日期、筛选办法和大致样本数；先遮蔽姓名、手机号、账号、订单号、地址和可识别截图。"],["第 3 轮｜30 分钟：逐条编码","每段原话只记一个主要主题：触发场景、要完成的任务、疑问、决策标准或购买后问题。保留脱敏原句，不把团队总结用引号冒充用户原话。重复表达合并成主题并保留可追溯的样本编号。"],["第 4 轮｜20 分钟：做用户场景卡","按“某类用户 + 正在做什么 + 什么触发问题 + 现在怎么处理 + 仍有何顾虑”写一句话。补一行不适用情形。用另一位同事复述：若复述出不同意思，说明描述还不够具体。"],["第 5 轮｜20 分钟：事实与证据交叉核对","每个候选购买理由问三遍：实物/文件能证明吗？拍摄能让人看明白吗？真实供应和售后能持续兑现吗？任一答案是“不确定”，就把该项标成待核验，不进定稿。"]],example:"不要写“年轻人都喜欢”。改写为“在【具体任务】前，需要确认【某项适配/使用问题】的人”；样本注明来自【来源/日期/筛选范围】，结论注明“目前样本仅支持……，不能推断……”",handoff:"商品负责人交付签核事实卡；研究/客服交付去标识化主题卡；创意策划签收用户场景、异议和证据缺口。"},
    {label:"从假设到可拍脚本：一次创意评审",blocks:[["先定变量，不先写漂亮台词","把测试命题写成“对【明确用户】，在【场景】呈现【一个画面/信息变化】，相对【现有版本】，观察【一个主指标】”。确定对照素材，标出本次只改的一个变量。"],["写 3 个方向而不是 3 句近义句","方向示例：场景开始、直接演示、疑问回答。每个方向各写“第一帧看见什么、目标用户为什么相关、后续什么画面兑现开场”。仅替换形容词不算独立角度。"],["按 5 个信息块填脚本","开场（用户/场景）→问题（事实而非恐吓）→商品动作（连续真实演示）→证据和适用条件→自然下一步。为每块写预计秒数；一段话超过一个主意思就拆段或删减。"],["分镜现场读一遍","策划读台词、导演说景别、摄影说明机位、商品负责人指出证据镜头、审核人员逐项问出处。无法说出镜头怎么证明的信息先改写，不用“后期加字”掩盖证据缺失。"],["评审会只做三类结论","通过：文字、画面和证明计划一致；修改：指出具体句子/镜头、修改人和期限；待核验：列证据负责人和截止日。口头说“看着不错”不是过审。"]],example:"创意假设：把【已确认的操作细节】放在开场，测试是否更容易吸引【已定义用户】继续观看；对照为【当前开场】；主指标为【团队确定的观看事件】；画面必须保留【真实操作条件】。",handoff:"锁定脚本版本号，冻结SKU/主张/分镜；同时把“允许说什么、不能暗示什么、缺哪条证据”交给导演、商品和审核岗位。"},
    {label:"开拍前 30 分钟到收工交卡",blocks:[["T−30 分钟｜点货与授权","按脚本清点每个SKU、配件、包装版本和备用品；演员/场地/品牌/音乐授权确认用途、平台、地区和期限。缺授权的镜头从通告中移除或换成已许可方案。"],["T−20 分钟｜设备与画面校准","按交付平台设定画幅、分辨率、帧率和方向；检查镜头污渍、曝光、白平衡、焦点和字幕安全区。拍5秒测试并在目标手机上看一次，确认产品细节和标签都可辨认。"],["T−10 分钟｜监听和现场安全","录环境底噪、口播测试和一次完整产品操作；耳机监听是否削波、风噪和电流声。确认电线、灯架、热设备、食物道具或户外场地安全；由制片报备应急联系人和休息时间。"],["正式拍摄｜按“证据镜头优先”","先拍必须证明卖点的连续操作，再补场景、特写、封面和反应镜头。每次改变测试条件、机位或产品状态都在场记注明；避免摆拍结果却遗漏真实步骤。每组拍完由导演和商品负责人共同核对覆盖。"],["收工前｜三人交叉确认","摄影报镜头号，导演对照分镜勾可用/补拍，商品/审核代表复核关键事实镜头。发现缺镜头当场补；无法补则记录影响及决策人，不以“剪辑想办法”结案。"],["交卡｜双份校验再格式化","按项目/SKU/日期/场景/镜头号命名，保留原始卡结构；复制到两个经授权、相互独立的位置，抽样播放并比对文件数。交接记录写存储位置、权限、卡片是否核验，确认后再清卡。"]],example:"场记：`C02_SH07_T03`；内容：手部完整安装演示；状态：可用；限制：未拍到最终尺寸标注；补拍负责人：摄影；截止：离场前。实际团队命名以仓库规则为准。",handoff:"摄影交原片/场记/双备份位置；制片交授权索引/现场问题；剪辑签收素材数量、缺失镜头和审核禁区。"},
    {label:"剪辑到发布：同一版本逐帧对齐",blocks:[["粗剪只排信息，不先做包装","先用占位镜头排出开场、问题、演示、证据/限制和下一步。粗剪旁边写每段目的；没有对应用户问题的镜头标为待删，不为“显得丰富”硬留。"],["逐句对字幕，逐画面对事实","编辑逐字对照最终口播和事实卡，复核数字、型号、价格、单位、时间、限定词。字幕不能新增口播没有的夸张承诺；画面也不能通过特写/对比暗示更强的结论。"],["手机端复核可读性","在实际目标尺寸预览：首帧在静音下是否看懂，字幕是否被按钮遮挡、每屏是否读得完，关键限制是否停留足够时间。声音先听语音清晰度，再听音乐，不让音乐盖口播。"],["导出前锁定规格与资产许可","向平台/投放负责人确认当前允许的比例、编码、尺寸、字幕和封面规则；检查音乐来源的商业使用权。母版、工程、审核版、各平台导出版分开保存并写明版本差异。"],["最终版二次签核","对最终导出文件重新走审核，不复用旧预览版的批准。登记文件名、修改时间、版本号/校验值、审核人、渠道和期限；任何之后修改字幕、封面、音乐或CTA都创建新版本再审。"]],example:"版本差异：V03 与 V02 只改开场第1镜头；正文、CTA、受众、落地页和优惠均不变；素材均已授权；签核人及时间：待填写。",handoff:"剪辑交最终文件、工程和版本差异；审核交签核单和允许渠道；投放收到的素材ID须与签核版本一一对应。"},
    {label:"测试上线的日常节奏与止损动作",blocks:[["投放前一工作日｜冻结实验定义","主理人确认测试ID、素材版本、对照组、唯一变量、目标事件、保护指标、归因窗口、时区、预算上限和结束时间。规则先写好，不能看结果后再改“胜负标准”。"],["开投前｜按屏幕清单双人核验","操作者对账户、广告组、素材、目标、地区、版位、链接、事件、预算和排期逐项核对；复核人看一遍关键字段和审批记录。权限/界面各平台不同，按实际最新设置核对，不照抄通用步骤。"],["测试期间｜按责任人轮班记录","每次巡检只记事实：时间、消耗、审核/链接/库存、事件回传、评论或客诉；变更写明是谁、何时、为什么、谁批准。不得为了短时波动无记录地频繁调预算。"],["触发异常｜立即止损并保留证据","出现超审批预算、错商品/错价格、链接不可用、合规疑点、事件断流或服务异常时，由有权限者按预案暂停相关内容/花费；记录截图、时间、版本和影响范围，再联系升级人。"],["到观察终点｜一次性冻结数据","按预设时间与归因窗口导出各组数据；记录时区、字段定义、延迟情况和过滤方式。检查重复、缺失、订单尚未成熟、样本太小或促销/断货等干扰。"]],example:"每日记录：`09:00 UTC+8`；版本 `V03`；状态“链接可开，商品有货，未改预算”；花费和事件从【实际后台导出】；今日结论“继续观测至预设窗口”，不做主观绩效判断。",handoff:"投放交事件定义、设置截图、变更日志和同口径导出；分析收到素材映射表、观察窗口和所有已知干扰。"},
    {label:"复盘会怎么把数据变成下一轮",blocks:[["第 0 步｜锁定一份可信数据快照","统一日期/时区/币种/归因窗口和转化定义，明确数据来自广告后台、订单/财务还是客服。没有匹配版本或无法解释的字段标记缺失，不用截图手动挑数。"],["第 1 步｜先看完整漏斗和保护项","对照展示、有效观看、点击、商品页到达、加购/支付、取消/退款、投诉、单笔贡献。先查事件是否正常，再比较率；同时看绝对量和分母，避免小基数百分比误导。"],["第 2 步｜一条结论只对应一段证据","把记录分成“观察到什么”“可能为什么”“还需要验证什么”。例：“点击/展示比对照低”是观察；“因为开场不相关”是解释；需要开场理解测试或新一轮对照来验证。"],["第 3 步｜把异常交给正确岗位","开场/表达问题交策划；规格/价格/库存交商品；链接/页面承接交运营；追踪问题交分析/技术；授权/宣称交审核；退款/负面反馈交客服和商品。不要只要求剪辑“再优化”。"],["第 4 步｜只选一件能验证的改变","下一轮写清唯一变量、对照、主指标、保护指标、负责人、审批预算、观察终点和停止规则。保留旧版本；若有多项同时更改，这轮只作为探索，不宣称因果。"],["第 5 步｜归档和检查授权期限","素材、源工程、脚本、主张证据、授权范围、审查结论、测试窗口、结果与复用限制放到团队授权的存储位置。为权限到期、商品换代和政策变化设置复查日期。"]],example:"本轮结论格式：`观察（含窗口/样本/口径）→ 解释（标注待验证）→ 决策（继续/停止/补证据）→ 一项行动（负责人/日期/验收指标）`。",handoff:"主持人把行动项逐条读回；负责人确认接受、交付时间和需要谁配合；下次会议从未关闭行动开始。"}
  ];

  const TEMPLATE_DATA = {
    "项目启动简报":`项目代号 / 日期：\n负责人 / 决策人 / 审核人：\n商品SKU / 当前版本 / 目标市场 / 平台：\n业务问题（现在具体卡在哪里）：\n主目标（仅1项）/ 事件定义 / 统计窗口：\n保护指标（退款、客诉、毛利、库存等）：\n目标用户 / 使用场景 / 真实需求来源：\n主购买理由 / 证据来源 / 适用范围：\n当前售价 / 优惠 / 库存 / 履约承诺：\n货品成本 / 佣金 / 包材物流 / 退款损耗 / 其他费用：\n首轮总预算 / 每日上限 / 审批人 / 停止权限：\n上线日期 / 复盘日期 / 时区与归因口径：\n已知风险 / 禁用表达 / 授权事项：\n本轮成功标准（写清公式）：`,
    "商品事实与证据卡":`商品名称 / SKU / 版本 / 信息核对日期：\n参数｜准确表述｜证据文件/来源｜证据负责人｜适用范围\n材质 / 成分：\n尺寸 / 规格：\n适配型号 / 适用对象：\n使用方法 / 操作条件：\n效果/测试事实（记录完整条件）：\n认证/检测（机构、编号、有效范围）：\n价格/优惠/赠品（截止与限制）：\n库存/发货/保修/退换：\n不适用情形 / 注意事项：\n可说的准确表述：\n暂不可说的主张及原因：\n复核人 / 复核日期 / 商品版本变化触发重新审核的条件：`,
    "创意假设与实验卡":`假设编号 / 日期 / 商品SKU：\n目标人群和具体场景：\n观察到的事实（来源与样本）：\n待验证解释（明确是推测）：\n可证伪假设：对【人群】展示【表达/镜头】，相比【对照】，会改变【指标】，因为【理由】。\n主指标（公式 / 来源）：\n保护指标（退款、客诉、毛利等）：\n唯一主要变量：\n保持不变的条件（落地页、受众、预算、时段等）：\n预算上限 / 观察窗口 / 归因口径：\n最小判断条件 / 样本限制：\n停止条件 / 决策人：\n结果：支持 / 不支持 / 证据不足\n证据和替代解释：\n下一步 / 负责人 / 到期日：`,
    "15-30秒视频脚本":`素材ID / 版本号 / 商品SKU / 日期：\n目标用户与一个具体场景：\n单一购买理由：\n本条可验证假设：\n\n时间｜画面/动作｜口播｜屏幕字幕｜声音｜证据/限制\n00–02：第一帧给什么？用户为什么停下？\n02–06：发生了什么具体问题/需求？\n06–14：产品做什么动作？关键步骤是否拍全？\n14–21：展示哪项可核验证据？测试条件是什么？\n21–26：适用人群/限制/规格是什么？\n26–30：用户下一步做什么？\n\n拍摄所需道具 / 场景 / 人员：\n需审核主张与证据：\n授权素材 / 音乐 / 肖像：\n剪辑与导出规格 / 版本差异：\n撰稿 / 商品核实 / 审核签核 / 日期：`,
    "拍摄通告":`项目 / 拍摄日 / 版本 / 制片人：\n集合时间 / 场地地址 / 场地联系人 / 进场限制：\n天气 / 交通 / 停车 / 备选地点：\n到场人员 / 联系方式（仅在授权工作区保存）：\n商品SKU / 备用件 / 样品状态：\n场景顺序 / 每个场景预计时间：\n镜头单位置 / 脚本版本 / 现场最终拍板人：\n摄影设备 / 镜头 / 三脚架 / 灯光 / 收音：\n存储卡 / 电池 / 备份盘 / 文件命名规则：\n服装 / 道具 / 置景 / 清洁物品：\n肖像 / 音乐 / 场地 / 商标授权状态：\n安全事项 / 休息 / 餐饮 / 紧急联系人：\n预计收工 / 素材备份负责人 / 交接时间：`,
    "镜头覆盖清单":`□ 场景建立镜头（地点与情境看得明白）\n□ 人物/手部动作（表演不遮挡商品细节）\n□ 商品整体与可识别版本信息\n□ 关键功能/材质/构造特写\n□ 使用步骤按真实顺序完整拍摄\n□ 所有重要演示有连续镜头和条件说明\n□ 对比镜头同条件且比较对象获得许可\n□ 结果/测量镜头可复核，不以剪辑制造结论\n□ 规格、适配、限制、必要提示可读\n□ 静音观看仍能理解核心流程\n□ 口播干净版、环境声、补录、备用开场\n□ 空镜 / 过渡 / 特写 / 封面候选\n□ 镜头号标记可用或补拍及原因\n□ 原片双位置备份并抽样播放核实\n素材卡 / 场记 / 备份负责人 / 日期：`,
    "审核与权利台账":`项目 / 视频版本 / 文件校验值：\n拟发布市场 / 平台 / 渠道 / 类目：\n主张原文｜证据位置｜可支持范围｜审查人｜结论\n\n商品事实核对 / SKU版本：\n参数、效果、比较、优惠、评价、认证等主张：\n肖像/声音授权（对象、渠道、地区、期限、用途）：\n音乐/音效许可（来源、商业使用范围、地区、期限）：\n场地、商标、UGC、第三方素材许可：\n隐私/敏感信息检查：\n字幕/画面/封面/标题/商品页一致性：\n平台当前政策与当地适用规则复核：\n未解决问题 / 修改要求 / 负责人 / 截止：\n最终签核 / 日期 / 重新审核触发条件：`,
    "每日投放记录":`日期 / 时区 / 账户 / 操作者：\n素材ID / 版本 / 实验编号：\n预算 / 当日花费 / 累计花费：\n展示 / 有效播放 / 播放口径：\n点击 / CTR（写分母定义）：\n商品页访问 / 加购 / 下单 / 支付（事件口径）：\n归因窗口 / 归因收入 / CPA / ROAS：\n退款 / 取消 / 客诉 / 实际贡献（数据来源）：\n账户设置变更（时间、原因、审批人）：\n链接/库存/追踪/审核状态：\n异常事实 / 已执行措施 / 通知对象：\n今日判断：继续观察 / 停止 / 待数据成熟：`,
    "复盘与行动项":`项目 / 周期 / 复盘主持 / 参与岗位：\n本轮目标 / 主指标 / 保护指标 / 口径：\n【事实】同口径结果、来源、日期、样本、限制：\n【漏斗】展示→观看→点击→页面→成交→退款→贡献：\n【异常】库存、促销、账户变更、时段、外部事件：\n【解释】哪些已证实？哪些只是可能原因？\n【替代解释】至少列出一个可检验的其他原因：\n结论：支持 / 不支持 / 证据不足：\n保留什么 / 暂停什么 / 新增什么：\n下轮单一变量与实验假设：\n负责人 | 交付物 | 到期日 | 验收指标：\n风险升级人 / 下一次复核日期：`,
    "素材命名规范":`推荐格式：YYYYMMDD_品牌_商品SKU_场景_角度_HookA或B_主体01_平台_比例_语言_状态\n示例：20261217_QH_SKU01_通勤_实测_HookB_Body01_Platform_9x16_zh_CN_REVIEW\n\n文件夹层级：\n01_Brief与商品事实 / 02_脚本与分镜 / 03_授权与审核\n04_RAW原片（只读） / 05_Project工程 / 06_Review审核版\n07_Master母版 / 08_Platform平台导出 / 09_Data复盘\n\n文件记录字段：素材ID / 版本 / 主假设 / 唯一变量 / 负责人 / 日期\n事实证据链接 / 授权范围与截止 / 审核结论 / 复用限制\n投放设置 / 时间窗口 / 统计口径 / 指标 / 退款与客诉\n个人信息和账户凭证不得写入文件名或公开仓库。`
  };

  const EXTERNAL_TOOLS = [
    {name:"Canva",category:"设计与封面",url:"https://www.canva.com/",note:"用于封面、简单版式与协同审阅；商用素材和字体请逐项核对授权。"},
    {name:"CapCut / 剪映",category:"剪辑与字幕",url:"https://www.capcut.com/",note:"剪辑/字幕入口；云端和本地功能、商用音乐授权以所在地区和当前条款为准。"},
    {name:"Google Sheets",category:"表格与协作",url:"https://sheets.google.com/",note:"可将工作台导出的CSV上传做多人协作；按团队权限和隐私制度共享。"},
    {name:"Google Trends",category:"公开趋势研究",url:"https://trends.google.com/trends/",note:"探索公开搜索趋势，不代表销量或因果关系。"},
    {name:"Meta Ads Manager",category:"广告投放",url:"https://www.facebook.com/adsmanager/",note:"广告账户需要用户自己登录及相应授权；本工作台不会代替账户下单。"},
    {name:"TikTok Ads Manager",category:"广告投放",url:"https://ads.tiktok.com/",note:"根据地区选择官方入口并核对当前广告政策和账户权限。"},
    {name:"YouTube Studio",category:"发布与分析",url:"https://studio.youtube.com/",note:"管理自己有权访问的频道与视频数据。"},
    {name:"Meta Business Suite",category:"发布与分析",url:"https://business.facebook.com/",note:"需要组织授权；发布前再检查广告、内容和商业资产权限。"},
  ];

  let state = loadState();
  let activeView = "overview";
  let currentRole = "lead";
  let currentTool = null;
  let activeTemplate = Object.keys(TEMPLATE_DATA)[0];
  let selectedWorkflow = 0;
  let toastTimer;
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const main = $("#mainContent");

  function defaultState(){
    return {project:{name:"未命名项目",sku:"",market:"",platform:"",owner:"",deadline:"",goal:"",audience:"",offer:"",budget:"",currency:"CNY",price:"",discount:"",cogs:"",commission:"",fulfillment:"",refundRate:"",misc:""},tasks:{},forms:{},assets:[],experiments:[],claims:[],activeWorkflow:0,updatedAt:null};
  }
  function loadState(){
    const base=defaultState();
    try{
      const saved=JSON.parse(localStorage.getItem(STORE_KEY)||"null");
      if(!saved||typeof saved!=="object")return base;
      return {...base,...saved,project:{...base.project,...(saved.project||{})},tasks:saved.tasks||{},forms:saved.forms||{},assets:Array.isArray(saved.assets)?saved.assets:[],experiments:Array.isArray(saved.experiments)?saved.experiments:[],claims:Array.isArray(saved.claims)?saved.claims:[]};
    }catch(error){loadWarning = true; return base}
  }
  function saveState(){
    state.updatedAt=new Date().toISOString();
    try{localStorage.setItem(STORE_KEY,JSON.stringify(state));$("#saveStatus").textContent="已保存在本机"}
    catch(error){$("#saveStatus").textContent="保存失败";toast("浏览器存储空间不足，请先导出备份。","error")}
    updateNavProgress();
  }
  function esc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function val(id){return state.project[id]??""}
  function money(n){return new Intl.NumberFormat("zh-CN",{style:"currency",currency:state.project.currency||"CNY",maximumFractionDigits:2}).format(Number(n)||0)}
  function toast(message,type=""){const node=document.createElement("div");node.className=`toast ${type}`;node.textContent=message;$("#toastRegion").append(node);setTimeout(()=>node.remove(),3000)}
  function updateNavProgress(){
    const done=WORKFLOW.reduce((n,step,i)=>n+step.checks.filter((_,j)=>state.tasks[`wf-${i}-${j}`]).length,0);
    const total=WORKFLOW.reduce((n,s)=>n+(s.checks||[]).length,0);
    const pct=total?Math.round(done/total*100):0;const badge=$("#navProgress");if(badge)badge.textContent=`${pct}%`;
  }
  function viewTitle(view){
    const names={overview:"全局总览",project:"项目任务台",workflow:"全流程 SOP",toolbox:"岗位工具箱",library:"模板与素材库",analytics:"投放复盘中心",settings:"工作区设置"};
    return names[view]||ROLE_DATA.find(x=>x.id===view)?.name||TOOLS.find(x=>x.id===view)?.name||"增长片场";
  }
  function go(view,opts={}){
    if(view.startsWith("tool:")){currentTool=view.slice(5);activeView="tool";renderTool(currentTool)}
    else if(ROLE_DATA.some(r=>r.id===view)){currentRole=view;activeView="role";renderRole(view)}
    else{activeView=view;currentTool=null;renderView(view)}
    $$(".nav-link").forEach(x=>x.classList.toggle("active",x.dataset.view===view));
    $$(".role-link").forEach(x=>x.classList.toggle("selected",x.dataset.role===view));
    $("#crumbCurrent").textContent=viewTitle(view==="tool"?currentTool:view);
    if(!opts.keepScroll)window.scrollTo({top:0,behavior:"smooth"});
    closeMobileNav();
  }
  function renderSidebar(){
    $("#roleNav").innerHTML=ROLE_DATA.map(r=>`<button class="nav-link role-link" data-role="${r.id}" type="button"><i class="role-dot" style="background:${r.color}"></i><span>${esc(r.name)}</span><span class="tiny-arrow">›</span></button>`).join("");
  }
  function updateProgress(){
    const total=WORKFLOW.reduce((n,s)=>n+(s.checks||[]).length,0);
    const done=Object.entries(state.tasks).filter(([key,value])=>key.startsWith("wf-")&&value).length;
    return total?Math.round(done/total*100):0;
  }
  function header(eyebrow,title,description,actions=""){
    return `<div class="view-header"><div><span class="eyebrow">${eyebrow}</span><h1>${title}</h1><p>${description}</p></div><div class="header-actions">${actions}</div></div>`;
  }
  function progressCard(){
    const pct=updateProgress();
    return `<section class="overview-hero"><div class="hero-copy"><span class="eyebrow">YOUR COMMERCE VIDEO OPERATING SYSTEM</span><h1>让每一条素材，<br>都有明确的下一步。</h1><p>从商品事实到脚本、拍摄、审核、投放与复盘。按岗位分工执行，把每个环节做成有交付物、有检查点、能持续复用的工作流程。</p><div class="hero-actions"><button class="button lime" data-go="workflow">继续全流程 SOP <span>→</span></button><button class="button translucent" data-go="project">打开当前项目</button></div></div><div class="hero-progress"><div class="progress-ring" style="--progress:${pct}%"><span>${pct}%</span></div><div class="progress-caption"><b>项目流程进度</b><span>${Object.values(state.tasks).filter(Boolean).length} 项已完成</span><span>共 ${WORKFLOW.reduce((n,s)=>n+s.checks.length,0)} 个检查点</span></div></div></section>`;
  }
  function renderOverview(){
    const completed=WORKFLOW.filter((_,i)=>stepDone(i)).length;
    const next=WORKFLOW.findIndex((_,i)=>!stepDone(i));const nextStep=WORKFLOW[Math.max(0,next)];
    const project=state.project;
    const economics=calculateEconomics();
    main.innerHTML=`${progressCard()}
      <div class="stats-grid">
        <div class="card stat-card"><div class="stat-label"><span>流程完成</span><span class="stat-icon">◫</span></div><div class="stat-value">${completed}<span style="font-size:11px;color:#919c94"> / ${WORKFLOW.length}</span></div><div class="stat-foot">按阶段验收，不跳过风险检查</div></div>
        <div class="card stat-card"><div class="stat-label"><span>岗位工作台</span><span class="stat-icon">♙</span></div><div class="stat-value">${ROLE_DATA.length}</div><div class="stat-foot">每个岗位含职责、能力与工具入口</div></div>
        <div class="card stat-card"><div class="stat-label"><span>内置生产工具</span><span class="stat-icon">⊞</span></div><div class="stat-value">${TOOLS.length}</div><div class="stat-foot">在浏览器本地输入，生成即用交付物</div></div>
        <div class="card stat-card"><div class="stat-label"><span>预算试算</span><span class="stat-icon">¥</span></div><div class="stat-value" style="font-size:17px">${economics.breakEvenCpa>0?money(economics.breakEvenCpa):"待填写"}</div><div class="stat-foot">单笔广告前贡献毛利 · 非利润保证</div></div>
      </div>
      <div class="overview-grid">
        <section class="card card-pad"><div class="card-heading"><div><h2>项目流程地图</h2><p>七大交付阶段 · 按检查点逐步解锁团队共识</p></div><button class="button small" data-go="workflow">打开流程 →</button></div><div class="timeline">${WORKFLOW.map((step,i)=>`<button class="timeline-row ${stepDone(i)?"done":i===next?"current":""}" data-workflow="${i}" style="width:100%;border:0;background:transparent;text-align:left;cursor:pointer"><span class="timeline-marker">${stepDone(i)?"✓":String(i+1).padStart(2,"0")}</span><span class="timeline-copy"><b>${esc(step.title)}</b><small>${esc(step.owner)} · ${esc(step.deliverable.split("、")[0])}</small></span><span class="timeline-meta">${esc(step.duration)}</span></button>`).join("")}</div></section>
        <section class="card card-pad"><div class="card-heading"><div><h2>当前建议推进</h2><p>按当前完成状态推荐下一个可执行动作</p></div><span class="badge">${next<0?"已完成":"NEXT STEP"}</span></div><div class="focus-card"><span class="focus-label">${next<0?"流程已全部勾选":"阶段 "+String(next+1).padStart(2,"0")+" · "+esc(nextStep.phase)}</span><h3>${next<0?"开始下一轮迭代":esc(nextStep.title)}</h3><p>${next<0?"回看项目复盘和行动项，设定新的假设与观察窗口。":esc(nextStep.goal)}</p><button class="button primary small" data-workflow="${Math.max(0,next)}">${next<0?"打开复盘工作台":"进入阶段SOP"} →</button></div><div class="checklist-mini"><label class="checkline"><input type="checkbox" data-quick="weekly-review" ${state.tasks["weekly-review"]?"checked":""}><span>已确定本轮的复盘时间与参与岗位</span></label><label class="checkline"><input type="checkbox" data-quick="budget-owner" ${state.tasks["budget-owner"]?"checked":""}><span>预算审批人与异常暂停联系人已确认</span></label><label class="checkline"><input type="checkbox" data-quick="data-source" ${state.tasks["data-source"]?"checked":""}><span>已知数据来源、时区与归因窗口</span></label></div></section>
      </div>
      <div class="section-gap"><div class="card-heading"><div><h2>一键进入岗位工作台</h2><p>岗位卡片包含工作目标、日常SOP、能力地图、考核口径和对应可用工具。</p></div><button class="button small" data-go="toolbox">浏览所有工具 →</button></div><div class="role-grid">${ROLE_DATA.slice(0,8).map(roleCard).join("")}</div></div>
      <div class="section-gap"><div class="card-heading"><div><h2>常用工作台工具</h2><p>点击直接进入工具界面，输入项目资料后即可生成、复制或导出。</p></div><button class="button small" data-go="toolbox">全部 ${TOOLS.length} 个工具 →</button></div><div class="quick-grid">${["brief","script-builder","safety-review","metrics"].map(id=>{const t=toolById(id);return `<button class="quick-card" data-tool="${id}"><span class="quick-icon">${t.icon}</span><span><b>${esc(t.name)}</b><small>${esc(t.output)}</small></span></button>`}).join("")}</div></div>
      <p class="source-note">项目：${esc(project.name)} · 数据保存于本机浏览器。尚未连接广告平台、云端团队空间或第三方剪辑软件；此工作台不代替平台账户操作。</p>`;
  }
  function roleCard(role){
    return `<button class="card role-card" data-role="${role.id}" style="text-align:left"><div class="role-card-top"><span class="role-symbol" style="color:${role.color}">${role.icon}</span><span class="badge gray">岗位工作台</span></div><h3>${esc(role.name)}</h3><p>${esc(role.goal)}</p><div class="role-card-footer"><span>${role.tools.length} 个相关工具</span><span>打开工作台 →</span></div></button>`;
  }
  function stepDone(i){return WORKFLOW[i].checks.every((_,j)=>state.tasks[`wf-${i}-${j}`])}
  function renderProject(){
    const p=state.project,e=calculateEconomics();
    const projectFields=`${field("name","项目名称",p.name,"例如：春季上新-主推单品")}${field("sku","商品 SKU / 版本",p.sku,"确认与在售商品版本一致")}${field("market","投放地区",p.market,"")}${field("platform","平台 / 渠道",p.platform,"可先写待选")}${field("owner","项目负责人",p.owner,"姓名或岗位名")}${field("deadline","目标上线日期",p.deadline,"","date")}${field("goal","主要业务目标",p.goal,"每轮只选一个主目标")}${field("audience","优先用户与场景",p.audience,"请具体到实际情境","textarea",true)}${field("price","成交单价（元）",p.price,"输入实际售价","number")}${field("discount","单笔优惠（元）",p.discount,"无优惠填0","number")}${field("cogs","商品成本（元）",p.cogs,"单件可变成本","number")}${field("commission","平台/支付佣金（元）",p.commission,"单件估算","number")}${field("fulfillment","履约/包材/运费（元）",p.fulfillment,"单件估算","number")}${field("refundRate","退款/售后损耗估计（%）",p.refundRate,"没有数据先填0并注明","number")}${field("misc","其他单件变动成本（元）",p.misc,"没有则填0","number")}${field("budget","测试总预算上限（元）",p.budget,"只填已审批额度","number")}`;
    main.innerHTML=`${header("PROJECT CONTROL ROOM","项目任务台",`在一个页面对齐项目基本信息、成本边界、角色协作与阶段验收。编辑自动保存在当前浏览器。`,'<button class="button" data-action="export-project">导出项目备份</button><button class="button primary" data-go="workflow">继续SOP →</button>')}
      <div class="two-col"><section class="card card-pad"><div class="card-heading"><div><h2>项目基本信息</h2><p>先填项目名、商品和目标；其余资料可以之后再补。</p></div><span class="badge">本地项目</span></div><form id="projectForm">
        <div class="quick-fields-head"><span class="quick-fields-label">快速开始</span><span>3 项核心输入 · 其余选填</span></div>${compactFieldMarkup(projectFields,["name","sku","goal"],"更多项目信息（选填）")}
        <div class="field full"><label>项目摘要</label><p class="source-note">主目标：${esc(p.goal||"待定义")} · 预算上限：${Number(p.budget)>0?money(p.budget):"待审批"} · 首要成本参考：${e.breakEvenCpa?money(e.breakEvenCpa):"待填写成本"}</p></div><div class="form-actions"><button class="button primary" type="submit">保存项目资料</button><button class="button" type="button" data-tool="brief">打开项目简报工具</button></div>
      </form></section>
      <section class="card card-pad"><div class="card-heading"><div><h2>阶段验收与风险</h2><p>未满足阶段门槛前，不要把勾选当作正式审批。</p></div></div><div class="progress-bar-large"><span style="width:${updateProgress()}%"></span></div><p class="source-note">全部SOP检查点完成度 ${updateProgress()}%</p>${WORKFLOW.map((s,i)=>`<div class="role-task"><span class="task-step">${i+1}</span><span><b>${esc(s.title)}</b><p>${stepDone(i)?"本地检查项已完成；请负责人核实交付物。":esc(s.gate)}</p></span><button class="button small" data-workflow="${i}">${stepDone(i)?"复核":"进入"}</button></div>`).join("")}</section></div>
      <div class="section-gap card card-pad"><div class="card-heading"><div><h2>项目岗位分工与责任边界</h2><p>每个交付物指定一个最终负责者；多人参与不代表多人同时拥有审批权。</p></div></div><div class="role-grid">${ROLE_DATA.map(roleCard).join("")}</div></div>`;
    $("#projectForm").addEventListener("input",e=>{if(e.target.name){state.project[e.target.name]=e.target.value;saveState()}});
    $("#projectForm").addEventListener("submit",e=>{e.preventDefault();saveState();toast("项目资料已保存在本机")});
  }
  function renderRole(id){
    const role=ROLE_DATA.find(r=>r.id===id);if(!role){go("overview");return}
    const tools=role.tools.map(toolById).filter(Boolean);
    main.innerHTML=`<div class="view-header"><div class="role-header"><span class="role-avatar" style="color:${role.color}">${role.icon}</span><div class="role-heading"><span class="eyebrow">ROLE WORKSPACE · ${role.title}</span><h1>${esc(role.name)}</h1><p>${esc(role.goal)}</p></div></div><div class="header-actions"><button class="button" data-go="toolbox">所有岗位工具</button></div></div>
      <div class="role-kpis">${role.metrics.map(m=>`<span class="role-kpi"><b>关注</b>${esc(m)}</span>`).join("")}<span class="role-kpi"><b>岗位能力</b>${role.skills.length} 项</span></div>
      <div class="two-col section-gap"><section class="card card-pad"><div class="card-heading"><div><h2>本岗位工作SOP</h2><p>每项任务都能一键打开对应工具，并将输出纳入项目交付。</p></div><span class="badge">${role.tasks.length} 项关键任务</span></div>${role.tasks.map((task,i)=>`<div class="role-task"><span class="task-step">${String(i+1).padStart(2,"0")}</span><span><b>${esc(task)}</b><p>${esc(role.skills[i]||"岗位协作")} · 完成后记录负责人、日期与可核验证据。</p></span><button class="button small" data-tool="${role.tools[Math.min(i,role.tools.length-1)]}">去执行 →</button></div>`).join("")}</section>
      <section class="card card-pad"><div class="role-profile"><h3>岗位说明与协作边界</h3><p>${esc(role.profile)}</p></div><div style="margin-top:13px"><div class="card-heading"><div><h2>能力 / Skill 地图</h2><p>点击 Skill 会打开对应工具界面。</p></div></div><div class="skill-chips">${role.skills.map((s,i)=>`<button class="skill-chip" data-tool="${role.tools[i%role.tools.length]}" title="打开：${esc(toolById(role.tools[i%role.tools.length])?.name)}">${esc(s)} ↗</button>`).join("")}</div></div><div class="card-heading" style="margin:15px 0 8px"><div><h2>工作质量的衡量方式</h2><p>结合业务目标设定周期、口径和负责数据源。</p></div></div><div class="tag-list">${role.metrics.map(m=>`<span class="tag-pill">${esc(m)}</span>`).join("")}</div></section></div>
      <div class="section-gap"><div class="card-heading"><div><h2>${esc(role.name)} · 可直接使用的工具</h2><p>点击进入内置工具；可输入、保存、复制输出或导出为文本。</p></div></div><div class="tool-grid">${tools.map(toolCard).join("")}</div></div>
      <div class="section-gap card card-pad"><div class="card-heading"><div><h2>跨岗位交接点</h2><p>本岗位的输入和输出要可复核，不能把“已沟通”当作交付。</p></div></div><div class="three-col"><div class="asset-card"><h4>接收前置输入</h4><p>确认商品版本、目标、截止时间、审批边界以及负责决策人；缺信息就先提阻塞项。</p></div><div class="asset-card"><h4>交付必须包含</h4><p>明确版本号、文件/资料位置、结论、证据来源、已知限制和下一位接收人。</p></div><div class="asset-card"><h4>异常时怎么处理</h4><p>停止有风险的传播或花费，保留事实和时间线，按预先约定联系有权限的负责人。</p></div></div></div>`;
  }
  function renderWorkflow(){
    const active=state.activeWorkflow||0;
    const actions=`<button class="button" data-action="print">打印 / 导出PDF</button><button class="button primary" data-tool="brief">先完善项目简报</button>`;
    main.innerHTML=`${header("END-TO-END OPERATING PLAYBOOK","全流程 SOP",`从目标和成本开始，到素材归档与下一轮假设为止。展开每个阶段，查看输入、详细操作、交付物、常见返工点、检查清单、岗位和工具。勾选会保存在本机，不等于正式审批。`,actions)}
      <div class="workflow-layout"><aside class="card workflow-toc"><h3>流程导航 · 7 阶段</h3>${WORKFLOW.map((s,i)=>`<button data-workflow="${i}" class="${i===active?"selected":""}"><span>${String(i+1).padStart(2,"0")}</span><span>${esc(s.title)}</span></button>`).join("")}<p class="source-note" style="padding:5px 7px">阶段检查点完成：${updateProgress()}%</p></aside><div>${WORKFLOW.map(workflowStep).join("")}</div></div>`;
    $$(".workflow-step").forEach(x=>x.classList.toggle("active-step",Number(x.dataset.step)===active));
  }
  function workflowStep(step,i){
    return `<article class="card workflow-step ${i===(state.activeWorkflow||0)?"active-step":""}" id="workflow-step-${i}" data-step="${i}">
      <div class="workflow-step-top"><span class="step-number">${String(i+1).padStart(2,"0")}</span><div><span class="eyebrow">${esc(step.phase)} · ${esc(step.duration)}</span><h2>${esc(step.title)}</h2><p class="step-summary">${esc(step.goal)}</p></div><span class="step-time">${esc(step.owner)}</span></div>
      <div class="step-grid"><div><h3 class="step-subtitle">开始前准备 · 输入资料</h3><ul class="step-list">${step.inputs.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3 class="step-subtitle" style="margin-top:11px">手把手执行顺序</h3><ol class="step-list">${step.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div><aside><div class="step-aside"><div><h4>阶段交付物</h4><p>${esc(step.deliverable)}</p></div><div class="deliverable"><strong>阶段门槛：</strong>${esc(step.gate)}</div></div><div class="inline-notice"><b>常见返工 / 风险：</b>${esc(step.pitfall)}</div></aside></div>
      <details class="field-guide"><summary><span>展开现场执行手册：时间节奏、逐项操作、交接示例</span><span>${FIELD_GUIDE[i].blocks.length} 个微步骤　＋</span></summary><div class="field-guide-body"><div class="field-guide-timeline">${FIELD_GUIDE[i].blocks.map((block,n)=>`<article><span class="guide-index">${String(n+1).padStart(2,"0")}</span><div><h4>${esc(block[0])}</h4><p>${esc(block[1])}</p></div></article>`).join("")}</div><div class="field-guide-bottom"><div><b>可复制的记录范例</b><p>${esc(FIELD_GUIDE[i].example)}</p></div><div><b>交接时当面确认</b><p>${esc(FIELD_GUIDE[i].handoff)}</p></div></div></div></details>
      <div class="step-skills"><span>岗位技能：</span>${ROLE_DATA.filter(r=>step.owner.toLowerCase().includes(r.name.slice(0,2))||step.tools.some(id=>r.tools.includes(id))).slice(0,6).map(r=>`<button class="skill-chip" data-role="${r.id}">${esc(r.name)} ↗</button>`).join("")}</div>
      <div class="step-skills"><span>打开工具：</span>${step.tools.map(id=>{const t=toolById(id);return `<button class="skill-chip" data-tool="${id}">${esc(t.name)} ↗</button>`}).join("")}</div>
      <div class="step-check"><h3 class="step-subtitle">本阶段执行自检 <span class="badge gray">${step.checks.length} 项</span></h3><div class="checklist-mini">${step.checks.map((text,j)=>{const key=`wf-${i}-${j}`;return `<label class="checkline"><input type="checkbox" data-task="${key}" ${state.tasks[key]?"checked":""}><span>${esc(text)}</span></label>`}).join("")}</div></div>
      <div class="step-bottom"><span class="source-note">${stepDone(i)?"清单已勾选；请确认交付物和阶段门槛。":`已完成 ${step.checks.filter((_,j)=>state.tasks[`wf-${i}-${j}`]).length} / ${step.checks.length} 项`}</span><button class="button small" data-workflow="${Math.min(i+1,WORKFLOW.length-1)}">${i<WORKFLOW.length-1?"下一个阶段 →":"回到复盘起点 ↑"}</button></div>
    </article>`;
  }
  function toolById(id){return TOOLS.find(t=>t.id===id)}
  function toolCard(tool){
    return `<button class="card tool-card" data-tool="${tool.id}" style="text-align:left"><div class="tool-card-head"><span class="tool-icon">${tool.icon}</span><h3>${esc(tool.name)}</h3></div><p>${esc(tool.desc)}</p><div class="tool-card-footer"><span>${esc(tool.time)} · ${esc(tool.group)}</span><span>打开工具 ↗</span></div></button>`;
  }
  function renderToolbox(){
    const groups=[...new Set(TOOLS.map(t=>t.group))];
    main.innerHTML=`${header("PRODUCTION TOOLKIT · CLICK TO OPEN","岗位工具箱",`共 ${TOOLS.length} 个可直接使用的内置工具。点击任意卡片进入完整工作界面；资料仅在本机处理和保存。外部应用链接仅用于打开服务，不代表已接入或替你登录。`,'<label class="search-control">⌕ <input id="toolSearch" type="search" placeholder="搜索工具…"></label><button class="button" data-action="export-project">导出本地备份</button>')}
      <div class="inline-notice">安全边界：这个静态网站不会连接广告账户、自动发布内容、访问剪贴板外的数据或把项目资料发给服务端。要使用 Canva、剪辑软件、广告平台等，请自行打开外部服务并确认账号权限和条款。</div>
      ${groups.map(group=>`<section class="section-gap"><div class="card-heading"><div><h2>${esc(group)}</h2><p>${TOOLS.filter(t=>t.group===group).length} 个工作工具</p></div></div><div class="tool-grid">${TOOLS.filter(t=>t.group===group).map(toolCard).join("")}</div></section>`).join("")}
      <section class="section-gap"><div class="card-heading"><div><h2>外部工具快捷入口</h2><p>点击在新标签页打开官网。账户、付费、商业素材授权和登录均由你在对应产品处理。</p></div><span class="badge gray">非内置集成</span></div><div class="tool-grid">${EXTERNAL_TOOLS.map(t=>`<a class="card tool-card" href="${t.url}" target="_blank" rel="noopener noreferrer"><div class="tool-card-head"><span class="tool-icon">↗</span><h3>${esc(t.name)}</h3></div><p>${esc(t.note)}</p><div class="tool-card-footer"><span>${esc(t.category)}</span><span>打开官网 ↗</span></div></a>`).join("")}</div></section>`;
    toolSearchSupport();
  }
  function toolForm(tool){
    const saved=state.forms[tool.id]||{};
    const common=`<input type="hidden" name="_tool" value="${tool.id}">`;
    const projectDefaults=tool.id==="unit-economics"?{price:"price",discount:"discount",cogs:"cogs",commission:"commission",fulfillment:"fulfillment",refundRate:"refundRate",misc:"misc"}:tool.id==="brief"?{project:"name",sku:"sku",market:"market",audience:"audience",goal:"goal",budget:"budget"}:tool.id==="budget-planner"?{total:"budget"}:{};
    const inherited=Object.fromEntries(Object.entries(projectDefaults).map(([field,key])=>[field,state.project[key]]).filter(([,value])=>value!==undefined&&value!==""&&Number(value)!==0));
    const f=(name,label,placeholder="",type="text",opts={})=>{const value=saved[name]??inherited[name]??"";return `<div class="field ${opts.full?"full":""}"><label for="${tool.id}-${name}">${label}${opts.hint?` <span class="hint">${opts.hint}</span>`:""}</label>${type==="textarea"?`<textarea id="${tool.id}-${name}" name="${name}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>`:`<input id="${tool.id}-${name}" name="${name}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${opts.step?`step="${opts.step}"`:""} ${opts.min!==undefined?`min="${opts.min}"`:""}>`}</div>`};
    const select=(name,label,opts)=>`<div class="field"><label for="${tool.id}-${name}">${label}</label><select id="${tool.id}-${name}" name="${name}">${opts.map(x=>`<option value="${esc(x)}" ${saved[name]===x?"selected":""}>${esc(x)}</option>`).join("")}</select></div>`;
    let fields="";
    switch(tool.id){
      case"brief":fields=`${f("project","项目名称","例如：夏日通勤上新")}${f("sku","商品 SKU","SKU-001")}${f("market","地区 / 平台","如：中国大陆 / 待选平台")}${f("goal","唯一主目标","例如：有效支付订单")}${f("audience","目标用户与具体场景","谁在什么情境下遇到什么问题？","textarea",{full:true})}${f("problem","当前业务问题","当前最想解决的瓶颈","textarea")}${f("claim","单一购买理由","明确、具体、可证明")}${f("evidence","支持理由的证据","证据来源、文件和适用范围","textarea")}${f("price","实际售价（元）","199","number",{step:"0.01",min:0})}${f("budget","测试总预算上限（元）","仅填审批人已批准金额","number",{step:"0.01",min:0})}${f("owner","负责人 / 审批人","岗位或姓名")}${f("date","复盘日期","YYYY-MM-DD","date")}`;break;
      case"product-card":fields=`${f("product","商品名称 / SKU","准确到具体在售版本")}${f("spec","关键规格与参数","规格、材质、适配型号","textarea",{full:true})}${f("source","证据来源与版本","检测文件/说明书/测量记录及日期","textarea",{full:true})}${f("use","适用场景 / 人群","哪些情境适用")}${f("limits","限制条件 / 不适用情况","如实填写，不要省略")}
        ${f("claim","候选主张（原句）","例如：尺寸/材质等事实表达","textarea",{full:true})}${f("proof","能够支持它的证据","说明实际证据能支持什么，不能支持什么","textarea",{full:true})}${f("offer","价格 / 优惠 / 库存 / 交付","以实际售卖页和后台核对为准","textarea",{full:true})}${f("verifiedBy","核实人 / 日期","待核实则写明待核实")}`;break;
      case"unit-economics":fields=`${f("price","成交单价","199","number",{step:"0.01",min:0})}${f("discount","单笔优惠 / 补贴","0","number",{step:"0.01",min:0})}${f("cogs","商品成本","62","number",{step:"0.01",min:0})}${f("commission","平台 / 支付佣金","12","number",{step:"0.01",min:0})}${f("fulfillment","履约 / 包材 / 运费","16","number",{step:"0.01",min:0})}${f("refundRate","退款/售后损耗估计 %","5","number",{step:"0.1",min:0})}${f("misc","其他单笔变动成本","5","number",{step:"0.01",min:0})}${f("targetMargin","目标贡献利润（广告后/单）","0","number",{step:"0.01",min:0})}`;break;
      case"voice-mining":fields=`${select("source","原话来源",["客服咨询（已脱敏）","商品评价（已脱敏）","用户访谈（已同意）","搜索问题（公开数据）","售后原因（已脱敏）","其他合规来源"])}${select("theme","归类主题",["使用场景","购买任务","顾虑/异议","选择标准","价格与优惠","尺寸/适配","配送/售后","购买后反馈"])}${f("quote","粘贴脱敏后的用户原话","请先删去姓名、电话、账号、订单号和其他个人信息","textarea",{full:true})}${f("context","语境 / 样本信息","日期、商品版本、来自哪个渠道，不含身份信息")}${f("interpretation","团队解释（明确为假设）","原话不等于结论；写下可能解释","textarea",{full:true})}`;break;
      case"audience-map":fields=`${f("person","优先用户","以需要/行为描述，避免敏感属性推断")}${f("scene","触发场景","时间、地点、正在做的事、为何此刻")}${f("job","想完成的任务","用用户自己的语言写成动词")}${f("alternative","当前替代办法","现在怎么做、有哪些摩擦")}${f("barrier","主要顾虑 / 阻碍","价格、适配、风险、信任、使用难度等")}${f("trigger","购买触发点","什么真实信号让用户开始比较")}${f("exclude","明确不适用的情形","避免不必要误导","textarea",{full:true})}${f("source","证据与样本边界","来源、日期、样本数量/限制","textarea",{full:true})}`;break;
      case"objection-map":fields=`${f("objection","用户疑问 / 异议","尽量保留脱敏原话")}${select("type","异议类别",["是否有效/有用","尺寸/适配/兼容","价格/优惠","质量/耐用度","使用/安装/清洁","配送/库存/售后","信任/证据","其他"])}${f("answer","事实性回答","仅写已核实、可兑现的内容","textarea",{full:true})}${f("proof","应展示什么证据 / 镜头","现场演示、规格标签、文件、商品页信息")}${f("condition","条件 / 限制 / 下一步","不适用范围或需要用户确认的信息","textarea",{full:true})}`;break;
      case"angle-matrix":fields=`${f("audience","目标人群与场景","具体到某个使用时刻")}${f("claim","待讲的单一购买理由","例如：易安装（需证据）")}${f("proof","现有证明材料","演示、参数、授权证言等")}
        ${select("format","创意角度",["真实使用演示","具体问题场景","细节拆解","选购指南/规格对比","疑问回答","过程/幕后","用户故事（真实授权）"])}${f("control","对照版本是什么","写明已有基线/当前版本")}${f("variable","唯一主要变化","开场/画面/证据/节奏/CTA等，只选一项")}${f("metric","主指标与保护指标","事件定义、口径、退款/客诉/毛利")}${f("hypothesis","假设及可能替代解释","为什么可能有效；什么情况会推翻它","textarea",{full:true})}`;break;
      case"hook-lab":fields=`${f("audience","目标用户","")}${f("scene","具体情境","用户此刻在做什么")}${f("need","真实问题 / 任务","不夸大、不制造恐惧")}${f("product","商品在镜头里能做的动作","实际能拍到的操作")}${select("style","主要开场方向",["用户场景提问","直接动作演示","细节特写","常见疑问","选择指南","真实过程开场"])}${f("evidence","接下来可以马上证明什么","使用演示/规格/有条件的测量")}`;break;
      case"script-builder":fields=`${f("audience","给谁看 / 什么场景","")}${f("claim","本条只讲一个什么理由","")}${f("hook","开头场景 / 动作","在第一帧出现什么？","textarea",{full:true})}${f("problem","用户问题与背景","一句到两句，不渲染风险")}${f("demo","产品动作 / 演示步骤","不要省略影响真实性的步骤","textarea",{full:true})}${f("proof","证据与适用条件","能证明什么、不能证明什么")}${f("limit","规格 / 限制 / 注意事项","让用户判断是否适用")}${f("cta","自然的下一步","查看规格、选择型号、了解规则等")}${f("seconds","目标时长（秒）","25","number",{min:10,max:90})}`;break;
      case"storyboard":fields=`${f("project","项目 / 商品 SKU","")}${f("script","脚本/版本内容","粘贴已核准脚本或台词，逐行切分为镜头","textarea",{full:true})}${select("frame","交付画幅",["9:16 竖屏","1:1 方屏","16:9 横屏","多比例安全构图"])}${f("place","拍摄地点 / 可用环境","")}${f("talent","出镜人员 / 授权状态","")}${f("props","道具 / 服装 / 产品版本","")}${f("sound","口播 / 环境声 / 音乐计划","音乐需确认商业许可")}`;break;
      case"shot-list":fields=`${f("script","脚本/情节顺序","每行一个动作或信息点","textarea",{full:true})}${f("product","产品SKU / 关键细节","")}${select("format","主要使用画幅",["竖屏 9:16","方屏 1:1","横屏 16:9"])}${f("proof","需要看到的证明动作","规格、步骤、过程或真实结果","textarea",{full:true})}${f("limits","安全区 / 不可漏拍条件","重要字幕、限制条件、连续演示等","textarea",{full:true})}`;break;
      case"shoot-plan":fields=`${f("date","拍摄日期","","date")}${f("duration","可用拍摄时间（小时）","4","number",{min:1,step:0.5})}${f("scenes","场景数量","2","number",{min:1})}${f("takes","预计每场景/镜头尝试数","3","number",{min:1})}${f("camera","摄像设备 / 帧率 / 分辨率","手机/相机、平台要求")}${f("audio","录音设备与监听人","领夹麦/枪麦/备用录音")}${f("storage","存储与双备份位置","说明负责人和空间")}${f("buffer","应急缓冲时长（分钟）","45","number",{min:0})}`;break;
      case"production-call":fields=`${f("date","拍摄日期","","date")}${f("callTime","集合时间（含时区）","09:00")}${f("location","地址 / 进场说明","不要公开敏感私人住址","textarea",{full:true})}${f("contact","现场联系人/制作负责人","")}${f("crew","到场岗位与集合时间","导演、摄影、录音、演员等","textarea",{full:true})}${f("schedule","场次 / 每场开始与预计结束","")}${f("props","产品版本、服装、道具、设备","")}${f("permissions","场地/肖像/音乐授权确认人","")}${f("safety","天气、交通、休息、安全提醒","")}`;break;
      case"caption-studio":fields=`${f("spoken","口播原文（逐句粘贴）","只处理非敏感、已获权利的内容","textarea",{full:true})}${f("keywords","必须逐字准确的参数/专有名词","用逗号分隔")}${f("pace","每屏字幕的最大字符参考","18","number",{min:6,max:40})}${select("style","输出格式",["逐句字幕/台词稿","字幕分屏建议","口播+屏幕信息拆分"])}${f("note","需要显示的限制条件/免责声明","")}`;break;
      case"safety-review":fields=`${f("market","目标投放地区","如：中国大陆、台湾、美国；请明确")}${select("category","商品类别",["普通日用品","食品/饮品","化妆品/个护","医疗/健康/保健","金融/保险","儿童/母婴","教育/培训","其他/待分类"])}${f("copy","完整视频口播、字幕、封面标题与CTA","粘贴拟发布完整文字","textarea",{full:true})}${f("claimEvidence","涉及的证据链接/文件编号和适用范围","仅登记引用，不上传敏感资料","textarea",{full:true})}`;break;
      case"claim-library":fields=`${f("claim","主张原文","精确到字、画面或口播")}${select("type","主张类别",["商品参数","测试/效果","功效/健康","比较/排名","价格/折扣","认证/权威","用户评价/证言","配送/售后","其他"])}${f("evidence","证据位置 / 文件编号","不要把机密文件上传至公共仓库")}${f("scope","证据能支持的范围/不能支持什么","写明样本、条件、有效期","textarea",{full:true})}${f("reviewer","审核人 / 复核日期","")}${select("status","当前状态",["待核验","已核验-允许该范围","需修改","不得使用","需专业升级"])}${f("expiry","证据复核/到期日期","","date")}`;break;
      case"landing-audit":fields=`${f("url","商品页URL（可选）","仅在本机记录，不会自动访问")}${f("sku","视频商品 SKU / 版本","")}${f("price","页面当前售价/优惠","")}${f("inventory","库存/规格可售情况","")}${f("delivery","配送时效/地区限制","")}${f("returns","退换货/保修/客服规则","")}${f("cta","视频行动提示与实际落地页","")}${f("owner","核对人 / 时间","")}`;break;
      case"utm-builder":fields=`${f("url","目标落地页URL","https://example.com/product","url",{full:true})}${f("source","utm_source","platform")}${f("medium","utm_medium","paid_social")}${f("campaign","utm_campaign","summer_launch_sku01")}${f("content","utm_content","hook_a_demo_v1")}${f("term","utm_term（选填）","audience_or_keyword")}${f("owner","命名规范 / 责任人","全部小写、统一下划线，避免个人信息")}`;break;
      case"budget-planner":fields=`${f("total","已审批的总测试预算（元）","3000","number",{min:0,step:"0.01"})}${f("days","计划测试天数","7","number",{min:1})}${f("groups","独立测试组数","3","number",{min:1})}${f("reserve","应急保留比例 %","15","number",{min:0,max:100,step:"0.1"})}${f("dailyMax","账户每日上限（审批值）","仅填已经批准的上限","number",{min:0,step:"0.01"})}${f("stopRule","停止/暂停条件","超预算、页面失效、错误信息、跟踪异常、客诉升高等","textarea",{full:true})}${f("approver","预算审批/暂停负责人","")}`;break;
      case"metrics":fields=`${f("impressions","展示量","10000","number",{min:0})}${f("views","有效播放 / 播放事件","平台定义请写清","number",{min:0})}${f("clicks","点击","300","number",{min:0})}${f("sessions","商品页有效访问","250","number",{min:0})}${f("orders","支付订单数","10","number",{min:0})}${f("spend","广告花费（元）","500","number",{min:0,step:"0.01"})}${f("revenue","归因成交额（元）","1800","number",{min:0,step:"0.01"})}${f("contribution","广告前单笔贡献毛利（元）","60","number",{step:"0.01"})}${f("refunds","退款/取消订单数","0","number",{min:0})}${f("window","数据日期、时区与归因窗口","例：12/10-12/17 UTC+8；点击归因7天")}`;break;
      case"creative-score":fields=`${f("id","素材 ID / 版本号","")}${select("role","评审角色视角",["目标用户","创意/导演","商品/事实审核","移动端静音观看","投放复盘"])}${f("score1","开场是否具体且与用户相关（0-5）","0","number",{min:0,max:5})}${f("score2","主卖点是否唯一且清晰（0-5）","0","number",{min:0,max:5})}${f("score3","产品动作是否真实可见（0-5）","0","number",{min:0,max:5})}${f("score4","证据是否可核验且有限定（0-5）","0","number",{min:0,max:5})}${f("score5","字幕/声音/手机可读性（0-5）","0","number",{min:0,max:5})}${f("score6","商品页衔接与行动提示（0-5）","0","number",{min:0,max:5})}${f("risk","未解决风险 / 修改动作","写具体哪一帧/哪句话、谁负责","textarea",{full:true})}`;break;
      case"experiment-board":fields=`${f("id","实验编号 / 日期","EXP-001")}${f("question","本轮问题 / 当前观察事实","不把猜测写成事实","textarea",{full:true})}${f("hypothesis","可证伪假设","对【用户】使用【改动】相较【对照】，会改变【指标】，因为【理由】。","textarea",{full:true})}${f("control","对照版本 / 唯一变化","必须只写一个主要变量")}${f("primary","主指标及公式/来源","")}${f("guard","保护指标（毛利、退款、客诉等）","")}${f("budget","审批预算上限（元）","0","number",{min:0})}${f("window","观察窗口/归因/时区","")}${f("stop","暂停条件 / 负责人","")}${f("sample","样本限制/其他干扰","")}`;break;
      case"retro":fields=`${f("period","复盘日期 / 数据周期","")}${f("goal","本轮目标与判定标准","")}${f("facts","事实（数值、来源、窗口、口径、样本限制）","只写可核验观察","textarea",{full:true})}${f("funnel","漏斗中最大观察变化","展示→观看→点击→页面→支付→退款/毛利","textarea",{full:true})}${f("explanation","可能解释（明确是假设）","")}${f("alternative","至少一个替代解释 / 混杂因素","")}${f("decision","保留/停止/继续验证什么","")}${f("action","下一动作｜负责人｜截止日期｜验收指标","一项动作一个明确owner","textarea",{full:true})}`;break;
      case"asset-library":{const assetFields=`${f("assetId","素材ID / 版本","如 SKU01_HookA_v1")}${select("type","资产类型",["原始视频","剪辑工程","审核版","投放版","脚本/分镜","音乐/授权凭证","测试数据","其他"])}${f("location","团队文件位置 / URL","粘贴团队有权限的文件链接","url",{full:true})}${f("rights","授权状态 / 复用限制","选填：地域、用途、期限等","textarea",{full:true})}${f("approval","审核状态 / 到期日","")}${f("performance","关联实验/结果","")}${f("owner","负责人","")}`;return `<div class="card card-pad"><div class="card-heading"><div><h2>快速登记素材</h2><p>先填素材名和文件链接即可；授权、审核等资料可展开补充。</p></div><span class="badge gray">${state.assets.length} 条索引</span></div><form class="asset-form" id="assetForm">${compactFieldMarkup(assetFields,["assetId","location"],"补充归档资料（选填）")}<div class="form-actions"><button class="button primary" type="submit">保存素材索引</button><button class="button" type="button" data-action="export-assets">导出台账 CSV</button></div></form></div><div class="card card-pad section-gap"><div class="card-heading"><div><h2>素材索引</h2><p>只登记团队文件位置，不上传素材；不要记录凭证、客户资料或未授权内容。</p></div></div>${renderAssets()}</div>`}
      default:fields=`${f("notes","工作内容","")}`;
    }
    const quickFields={
      brief:["project","sku","goal"],"product-card":["product","claim","proof"],"unit-economics":["price","cogs","fulfillment"],"voice-mining":["quote","source"],"audience-map":["person","scene","job"],"objection-map":["objection","answer"],"angle-matrix":["audience","claim","proof"],"hook-lab":["scene","need","product"],"script-builder":["audience","claim","hook"],storyboard:["script","frame"],"shot-list":["script","proof","product"],"shoot-plan":["date","duration","scenes"],"production-call":["date","callTime","contact"],"caption-studio":["spoken"],"safety-review":["copy","category"],"claim-library":["claim","evidence","status"],"landing-audit":["sku","price","inventory"],"utm-builder":["url","campaign","content"],"budget-planner":["total","days","groups"],metrics:["impressions","clicks","orders","spend","revenue"],"creative-score":["id","score1","score2"],"experiment-board":["hypothesis","primary","control"],retro:["facts","decision","action"]
    };
    const quickKeys=quickFields[tool.id]||[];
    return `<form class="tool-form" data-tool-form="${tool.id}">${common}<div class="quick-fields-head"><span class="quick-fields-label">快速开始</span><span>${quickKeys.length} 项核心输入 · 其他内容可选</span></div>${compactFieldMarkup(fields,quickKeys)}<div class="field full"><span class="source-note">先填核心项即可生成；不确定的事实写“待核实”。输入保存在此浏览器。</span></div><div class="form-actions"><button class="button primary" type="submit">生成工作稿</button><button class="button" type="button" data-action="copy-output" data-id="${tool.id}">复制结果</button><button class="button" type="button" data-action="download-output" data-id="${tool.id}">下载结果</button><button class="button" type="button" data-action="save-form" data-id="${tool.id}">保存输入</button><button class="button" type="button" data-action="clear-form" data-id="${tool.id}">重置</button></div></form><div class="output-panel" id="output-${tool.id}">${esc(saved._output||"")}</div>`;
  }
  function compactFieldMarkup(markup,primaryKeys=[],summary="补充选项（选填）"){
    const template=document.createElement("template");template.innerHTML=markup;
    const nodes=[...template.content.children];
    const fieldKey=node=>node.querySelector("[name]")?.name||"";
    const byKey=new Map(nodes.map(node=>[fieldKey(node),node]));
    const primary=primaryKeys.map(key=>byKey.get(key)).filter(Boolean);
    const optional=nodes.filter(node=>!primary.includes(node));
    primary.forEach(node=>node.classList.add("core-field"));
    return `<div class="tool-form quick-fields">${primary.map(node=>node.outerHTML).join("")}</div>${optional.length?`<details class="advanced-fields"><summary><span>${esc(summary)}</span><span class="advanced-count">${optional.length} 个可选字段　＋</span></summary><div class="tool-form advanced-fields-grid">${optional.map(node=>node.outerHTML).join("")}</div></details>`:""}`;
  }
  function field(name,label,value="",placeholder="",type="text",full=false){
    return `<div class="field ${full?"full":""}"><label for="project-${name}">${label}</label>${type==="textarea"?`<textarea id="project-${name}" name="${name}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>`:`<input id="project-${name}" name="${name}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}">`}</div>`;
  }
  function renderTool(id){
    const tool=toolById(id);if(!tool){go("toolbox");return}
    const roleLinks=tool.roles.map(r=>ROLE_DATA.find(x=>x.id===r)).filter(Boolean);
    main.innerHTML=`<div class="tool-detail"><div class="view-header"><div><button class="button small" data-go="toolbox" style="margin-bottom:10px">← 返回工具箱</button><div class="tool-detail-head"><span class="tool-icon">${tool.icon}</span><div><span class="eyebrow">${esc(tool.group)} · ${esc(tool.time)}</span><h1>${esc(tool.name)}</h1><p>${esc(tool.desc)}</p></div></div></div><div class="header-actions"><span class="badge">本地处理</span></div></div>
      <div class="two-col"><section>${tool.kind==="asset"?toolForm(tool):`<div class="card card-pad"><div class="card-heading"><div><h2>快速开始</h2><p>只填标记「先填」的核心项，其他资料默认收起。</p></div><span class="badge gray">${esc(tool.output)}</span></div>${toolForm(tool)}</div>`}</section><aside><div class="card card-pad"><div class="card-heading"><div><h2>三步即可使用</h2><p>不确定的内容先留空，之后再补。</p></div></div><div class="role-profile"><h3>① 填核心信息</h3><p>只需填写标记「先填」的项目；更多资料在下方展开，不是必填项。</p><h3 style="margin-top:11px">② 生成并人工核对</h3><p>结果是工作草稿。涉及商品事实、预算或合规时，交给对应负责人确认。</p><h3 style="margin-top:11px">③ 复制交接</h3><p>生成后点击“复制结果”或下载，发给下一个岗位；需要长期留存请同时备份项目。</p></div><div style="margin-top:12px"><div class="card-heading"><div><h2>相关岗位</h2></div></div><div class="skill-chips">${roleLinks.map(r=>`<button class="skill-chip" data-role="${r.id}">${esc(r.name)} ↗</button>`).join("")}</div></div><div class="inline-notice">不连接广告账户、不自动发布；不会替代专业审核。可选资料只在需要时展开。</div></aside></div></div>`;
  }
  function renderLibrary(){
    const names=Object.keys(TEMPLATE_DATA);
    main.innerHTML=`${header("DOCUMENTS · VERSIONED & REUSABLE","模板与素材库",`模板用于建立团队共同语言；生成后请替换示例、核实事实并指定负责人。素材台账只索引团队文件，不上传视频本体。`,'<button class="button" data-tool="asset-library">打开素材台账</button><button class="button primary" data-action="export-project">导出项目备份</button>')}
      <div class="card card-pad"><div class="card-heading"><div><h2>可复制项目模板</h2><p>${names.length} 份标准工作底稿，可编辑、复制、下载。复制到团队系统前遵守数据与权限制度。</p></div></div><div class="template-tabs" id="templateTabs">${names.map((n,i)=>`<button class="template-tab ${i===0?"active":""}" data-template="${esc(n)}">${esc(n)}</button>`).join("")}</div><div class="template-preview" id="templatePreview">${esc(TEMPLATE_DATA[activeTemplate])}</div><div class="form-actions"><button class="button primary" data-action="copy-template">复制模板</button><button class="button" data-action="download-template">下载 .txt</button><button class="button" data-action="print">打印 / PDF</button></div></div>
      <div class="two-col section-gap"><section class="card card-pad"><div class="card-heading"><div><h2>素材版本台账</h2><p>素材文件存团队获准使用的存储位置；本站记录路径和权利状态。</p></div><button class="button small" data-tool="asset-library">新增索引 →</button></div>${renderAssets()}</section><section class="card card-pad"><div class="card-heading"><div><h2>推荐命名与归档规则</h2><p>版本能找到、授权能证明、复用有边界。</p></div></div><pre class="template-preview">${esc(TEMPLATE_DATA["素材命名规范"])}</pre><div class="form-actions"><button class="button small" data-action="copy-naming">复制命名规范</button></div></section></div>`;
  }
  function renderAssets(){
    if(!state.assets.length)return `<div class="empty-state"><span class="tool-icon" style="margin:auto">▤</span><b>素材库还是空的</b>点击“新增素材索引”，记录素材ID、团队存储位置、授权范围和审核状态。本站只存索引，不上传或托管素材文件。</div>`;
    return `<div>${state.assets.map((a,i)=>`<div class="asset-entry"><span class="asset-type">${esc((a.type||"资产").slice(0,1))}</span><span class="asset-entry-copy"><b>${esc(a.assetId||"未命名资产")}</b><small>${esc(a.type||"")} · ${esc(a.approval||"审核状态待填")} · ${esc(a.owner||"")}</small>${a.location?`<a href="${esc(safeUrl(a.location))}" target="_blank" rel="noopener noreferrer" class="source-note">${esc(a.location)} ↗</a>`:""}</span><button class="button small" data-action="delete-asset" data-index="${i}">移除索引</button></div>`).join("")}</div>`;
  }
  function safeUrl(raw){try{const u=new URL(raw);return ["http:","https:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
  function renderAnalytics(){
    main.innerHTML=`${header("PERFORMANCE · QUALITY · DECISIONS","投放复盘中心",`把平台数据、退款与贡献利润放进同一张决策桌。填入同一个日期窗口、相同归因定义的数据；这里不自动连接或读取广告账户。`,'<button class="button" data-tool="experiment-board">登记实验</button><button class="button primary" data-tool="retro">写复盘记录</button>')}
      <div class="two-col"><section class="card card-pad"><div class="card-heading"><div><h2>漏斗指标与经济边界</h2><p>在线计算，不会将数据发送到服务器；请先统一平台定义和时区。</p></div><span class="badge gray">本机计算</span></div>${toolForm(toolById("metrics"))}</section>
      <section class="card card-pad"><div class="card-heading"><div><h2>判断顺序</h2><p>不要先给素材贴“好/差”标签，先定位断点。</p></div></div><div class="funnel">${[["展示","首屏是否让目标人群看懂"],["观看","开场、信息节奏、证明过程"],["点击","主利益点、CTA、相关性"],["落地页","商品、价格、规格、信任与库存"],["成交","支付事件、页面体验和服务"],["贡献","退款、变动成本、毛利与复购"]].map((x,i)=>`<div class="funnel-row"><span>${x[0]}</span><div class="funnel-track"><i style="width:${100-i*12}%"></i></div><b style="font-size:7px;color:#78857c;font-weight:500">${x[1]}</b></div>`).join("")}</div><div class="inline-notice">示意漏斗仅用于提示排查顺序，不代表你的真实转化数据或行业基准。具体判断应使用后台同口径数据和业务上下文。</div><div class="form-actions"><button class="button small" data-tool="creative-score">结构化评审素材</button><button class="button small" data-go="workflow">查看测试与复盘SOP</button></div></section></div>
      <div class="two-col section-gap"><section class="card card-pad"><div class="card-heading"><div><h2>实验记录</h2><p>每个实验都要写明假设、对照、唯一变量、预算、窗口与决策。</p></div><button class="button small" data-tool="experiment-board">＋ 新建实验</button></div>${renderExperiments()}</section><section class="card card-pad"><div class="card-heading"><div><h2>一页式复盘</h2><p>写事实、拆原因、做决定、落实负责人。</p></div><button class="button small primary" data-tool="retro">打开复盘工具 →</button></div><div class="role-profile"><h3>复盘会建议议程（50分钟）</h3><p>5分钟：确认目标、窗口与口径。<br>15分钟：只看数据事实和异常。<br>15分钟：逐层诊断漏斗并对照素材假设。<br>10分钟：确定继续/停止/补证据的决策。<br>5分钟：逐项确认负责人、截止时间和验收指标。</p></div></section></div>`;
  }
  function renderExperiments(){
    if(!state.experiments.length)return `<div class="empty-state"><b>还没有实验记录</b>不要先凭印象改素材。先登记可证伪假设、主指标和预算边界。</div>`;
    return `<div class="table-wrap"><table class="data-table"><thead><tr><th>编号</th><th>假设</th><th>唯一变量</th><th>主指标 / 窗口</th><th>预算上限</th><th></th></tr></thead><tbody>${state.experiments.map((x,i)=>`<tr><td>${esc(x.id)}</td><td>${esc(x.hypothesis||"")}</td><td>${esc(x.control||"")}</td><td>${esc(x.primary||"")}<br>${esc(x.window||"")}</td><td>${money(x.budget)}</td><td><button class="button small" data-action="delete-experiment" data-index="${i}">移除</button></td></tr>`).join("")}</tbody></table></div>`;
  }
  function renderSettings(){
    main.innerHTML=`${header("WORKSPACE · PRIVACY · BACKUP","工作区设置",`项目资料、进度、模板输入和实验记录存储于此浏览器的 localStorage。清理浏览器数据会删除它们；定期导出备份。`,'<button class="button primary" data-action="export-project">导出完整备份</button>')}
      <div class="two-col"><section class="card card-pad"><div class="card-heading"><div><h2>工作区基本设置</h2><p>更新项目名称、预算和单位经济所需参数。</p></div></div><form class="tool-form" id="settingsForm">${field("name","项目名称",state.project.name)}${field("sku","当前商品 SKU",state.project.sku)}${field("currency","币种代码",state.project.currency||"CNY","CNY / USD / TWD 等")}${field("budget","预算上限（审批值）",state.project.budget,"","number")}${field("price","商品价格",state.project.price,"","number")}${field("discount","优惠",state.project.discount,"","number")}${field("cogs","商品成本",state.project.cogs,"","number")}${field("commission","佣金成本",state.project.commission,"","number")}${field("fulfillment","履约成本",state.project.fulfillment,"","number")}${field("refundRate","退款损耗估算 %",state.project.refundRate,"","number")}${field("misc","其他变动成本",state.project.misc,"","number")}<div class="form-actions"><button class="button primary" type="submit">保存设置</button></div></form></section>
      <section class="card card-pad"><div class="card-heading"><div><h2>备份、迁移与隐私</h2><p>此静态网页不提供账号系统、云同步或团队权限管理。</p></div></div><div class="settings-row"><div><b>导出工作区 JSON</b><p>包含项目、表单、任务进度、实验记录和资产索引。</p></div><button class="button small" data-action="export-project">导出 JSON</button></div><div class="settings-row"><div><b>导入工作区 JSON</b><p>导入会替换当前本地工作区。先导出现有数据备份。</p></div><label class="button small">选择备份<input type="file" id="importFile" accept="application/json,.json" hidden></label></div><div class="settings-row"><div><b>打印当前视图 / 另存 PDF</b><p>适合将静态SOP、模板和复盘结果转成团队文档。</p></div><button class="button small" data-action="print">打印</button></div><div class="settings-row"><div><b>清空本地工作区</b><p>此操作会删除本浏览器内本网站保存的项目资料，无法撤销。</p></div><button class="button small danger" data-action="reset">清空数据</button></div><div class="inline-notice">不要在公共电脑输入真实账户凭证、未授权的人物信息、订单数据、支付资料或未公开商业机密。公开 GitHub Pages 上的代码和页面对所有访客可见；localStorage 只隔离浏览器，不等于团队服务端权限控制。</div></section></div>`;
    $("#settingsForm").addEventListener("input",e=>{if(e.target.name){state.project[e.target.name]=e.target.value;saveState()}});
    $("#settingsForm").addEventListener("submit",e=>{e.preventDefault();saveState();toast("工作区设置已保存")});
    $("#importFile").addEventListener("change",importBackup);
  }
  function renderView(view){
    const renders={overview:renderOverview,project:renderProject,workflow:renderWorkflow,toolbox:renderToolbox,library:renderLibrary,analytics:renderAnalytics,settings:renderSettings};
    (renders[view]||renderOverview)();
  }
  function calculateEconomics(source=state.project){
    const num=x=>Math.max(0,Number(x)||0),price=num(source.price),discount=num(source.discount);
    const net=price-discount;const refund=num(source.refundRate)/100;
    const variable=num(source.cogs)+num(source.commission)+num(source.fulfillment)+num(source.misc);
    const contribution=Math.max(0,net*(1-refund)-variable);
    return {net,variable,contribution,breakEvenCpa:contribution,targetCpa:Math.max(0,contribution-num(source.targetMargin||0)),breakEvenRoas:contribution>0?net/contribution:0};
  }
  function outputPanel(toolId,text){
    const panel=$(`#output-${toolId}`);if(panel){panel.textContent=text;panel.scrollIntoView({behavior:"smooth",block:"nearest"})}
  }
  function getFormObject(form){
    const obj={};new FormData(form).forEach((value,key)=>{if(key!=="_tool")obj[key]=String(value).trim()});return obj;
  }
  function saveToolForm(form){
    const id=form.dataset.toolForm;if(!id)return null;
    const values=getFormObject(form);state.forms[id]={...(state.forms[id]||{}),...values};saveState();return values;
  }
  function generateOutput(id,v){
    const p=state.project;let text="";
    switch(id){
      case"brief":text=`项目启动简报｜${v.project||p.name}\n生成时间：${new Date().toLocaleString("zh-CN")}\n\n商品 / SKU：${v.sku||"待补"}\n目标市场 / 平台：${v.market||"待补"}\n唯一主目标：${v.goal||"待定义"}\n目标人群与场景：${v.audience||"待补"}\n当前业务问题：${v.problem||"待补"}\n单一购买理由：${v.claim||"待核实"}\n证据来源：${v.evidence||"待核实"}\n价格 / 预算上限：${v.price?money(v.price):"待核实"} / ${v.budget?money(v.budget):"待审批"}\n负责人 / 审批人：${v.owner||"待指定"}\n复盘日期：${v.date||"待指定"}\n\n上线前必须另行确认保护指标、库存/履约、数据口径、授权与停止权限。`;break;
      case"product-card":text=`商品事实卡｜${v.product||p.sku}\n核对日期：${new Date().toLocaleDateString("zh-CN")}\n\n规格与参数：${v.spec||"待补"}\n证据来源：${v.source||"待核实"}\n适用范围：${v.use||"待明确"}\n限制/不适用情形：${v.limits||"待明确"}\n候选主张：${v.claim||"待填写"}\n证据能支持的范围：${v.proof||"待核实"}\n价格/库存/交付：${v.offer||"以真实售卖页和后台为准"}\n核实人：${v.verifiedBy||"待指定"}\n\n重要：素材只使用已核实、在售版本一致且能证明的事实。`;break;
      case"unit-economics":{
        const e=calculateEconomics({...p,...v});text=`单品经济试算｜${p.sku||"项目SKU"}\n净成交价（售价-优惠）：${money(e.net)}\n单笔变动成本：${money(e.variable)}\n估算退款/售后损耗率：${Number(v.refundRate??p.refundRate)||0}%\n广告前贡献毛利（粗估）：${money(e.contribution)}\n估算保本 CPA 上限：${money(e.breakEvenCpa)}\n满足目标贡献利润后的目标 CPA 上限：${money(e.targetCpa)}\n简化保本 ROAS（净成交额/广告前贡献）：${e.breakEvenRoas?e.breakEvenRoas.toFixed(2)+"x":"无法计算"}\n\n边界：此估算依赖输入的单笔成本和退款率，未必包含税费、人工、仓储、退款时滞、平台口径、长期价值与增量性。保本CPA不是推荐出价，也不是收益承诺。请财务/经营负责人核对完整模型。`;break}
      case"voice-mining":text=`用户原话整理｜主题：${v.theme||"待分类"}\n来源：${v.source||"待注明"}\n语境：${v.context||"待补"}\n\n脱敏原话：\n“${v.quote||"待添加"}”\n\n团队解释（假设，需验证）：${v.interpretation||"待添加"}\n\n后续动作建议：\n1. 检查这条表达是否包含可识别个人信息，必要时继续去标识化。\n2. 查找不同来源的重复主题；不要把单条表达当总体结论。\n3. 把主题写成具体使用场景或疑问，交给创意岗位验证。\n4. 公开引用或拍摄用户证言前，另行核对授权和平台要求。`;break;
      case"audience-map":text=`用户与场景画布\n\n优先用户：${v.person||"待描述"}\n触发场景：${v.scene||"待描述"}\n想完成的任务：${v.job||"待描述"}\n当前替代办法：${v.alternative||"待描述"}\n关键顾虑：${v.barrier||"待描述"}\n购买触发：${v.trigger||"待描述"}\n不适用范围：${v.exclude||"待明确"}\n证据与样本边界：${v.source||"待记录"}\n\n创意简写：为【${v.person||"该类用户"}】在【${v.scene||"该场景"}】完成【${v.job||"该任务"}】，如商品事实支持，演示它如何提供帮助；明确不适用的【${v.exclude||"条件"}】。`;break;
      case"objection-map":text=`异议处理卡\n类别：${v.type||""}\n用户疑问：${v.objection||""}\n事实性回答：${v.answer||"待核实"}\n应该展示的证据：${v.proof||"待设计"}\n条件/限制/下一步：${v.condition||"待补"}\n\n内容建议：优先用演示、商品页规格和真实流程回答；证据不足时记录待核验，不要补写无法证明的承诺。`;break;
      case"angle-matrix":text=`创意角度假设卡\n目标人群/场景：${v.audience||""}\n单一购买理由：${v.claim||""}\n现有证据：${v.proof||""}\n创意角度：${v.format||""}\n对照：${v.control||"待填写"}\n唯一变量：${v.variable||"待填写"}\n主指标/保护指标：${v.metric||"待填写"}\n可证伪假设：${v.hypothesis||"待填写"}\n\n第一帧建议：只呈现本角度与用户最相关的场景/动作；在主体演示中给出事实证据。其余条件尽量保持不变。`;break;
      case"hook-lab":{
        const scene=v.scene||"具体的使用场景",need=v.need||"真实存在的问题或任务",product=v.product||"可拍摄的产品动作";
        const hooks=[`场景提问：「${scene}时，你也会先确认${need}吗？」`,`动作开场：直接拍「${product}」，第一帧加上准确的场景字幕。`,`细节开场：先给${product}的近景，再用一句话说明它适用的具体场景。`,`疑问开场：「关于${product}，先把${need}这件事讲清楚。」`,`选择指南：「如果你在${scene}，先检查这项规格是否符合你的需求。」`];
        text=`开场草稿（需要结合品牌语气、真实商品事实和平台规范人工改写）\n用户：${v.audience||""}\n真实证据：${v.evidence||"待确定"}\n\n${hooks.map((x,i)=>`${i+1}. ${x}`).join("\n")}\n\n检查：不要暗示用户存在未证实的缺陷/危险；开场承诺必须在后续镜头里兑现；避免不真实倒计时、虚假稀缺和绝对化表达。`;break}
      case"script-builder":{
        const sec=Math.max(10,Number(v.seconds)||25);const slices=[Math.round(sec*.1),Math.round(sec*.2),Math.round(sec*.45),Math.round(sec*.17),sec-Math.round(sec*.1)-Math.round(sec*.2)-Math.round(sec*.45)-Math.round(sec*.17)];let n=0;
        const rows=[["场景钩子",v.hook||"用真实场景或动作直接开场","一眼看懂的画面；不先堆品牌口号"],["具体问题",v.problem||"准确交代用户要完成的任务","交代人群和问题，不夸大后果"],["产品演示",v.demo||"按真实步骤展示产品如何使用","清楚拍出过程；不剪去影响结论的步骤"],["证据与限制",v.proof||"补充已核实证据和测试条件",v.limit||"清晰写明适用范围、规格和限制"],["下一步",v.cta||"引导查看详情或适配规格","不做虚假稀缺；与商品页真实承接"]];
        text=`短视频脚本初稿｜目标时长约 ${sec} 秒\n目标用户/场景：${v.audience||""}\n单一购买理由：${v.claim||""}\n\n${rows.map((r,i)=>{const start=n;n+=slices[i];return `${String(start).padStart(2,"0")}–${String(n).padStart(2,"0")}秒｜${r[0]}\n画面：${r[1]}\n口播/字幕提示：${i===0?v.hook||"写一句具体、可兑现的开场。":i===1?v.problem||"解释需求。":i===2?v.demo||"逐步展示。":i===3?`${v.proof||"证据"}；${v.limit||"限制"}`:v.cta||"准确说明下一步。"}\n执行提醒：${r[2]}\n`}).join("\n")}审核待办：核对商品版本、主张证据、授权、字幕、音乐、商品页和CTA。`;break}
      case"storyboard":{
        const lines=(v.script||"").split(/\n+/).map(x=>x.trim()).filter(Boolean);
        const source=lines.length?lines:["开场场景与用户问题","产品整体与关键细节","真实操作/使用过程","证据、适用范围与规格","下一步提示"];
        text=`分镜工作表｜${v.project||p.name}｜画幅：${v.frame||"竖屏 9:16"}\n场地：${v.place||"待确认"}｜出镜：${v.talent||"待确认"}｜道具：${v.props||"待准备"}｜声音：${v.sound||"待确认"}\n\n${source.map((line,i)=>`${String(i+1).padStart(2,"0")}｜${["特写/近景开场","中景交代场景","产品特写/手部动作","连续过程/结果","清楚规格/CTA"][i%5]}\n信息/台词：${line}\n摄影执行：焦点锁定商品；曝光稳定；留字幕安全区；需要证明的步骤完整入镜。\n声音：${i===0?"收一条干净开场口播":"环境声/口播分轨；音乐待授权确认"}\n道具/风险：${v.props||"核实产品版本与道具；确保授权"}\n`).join("\n")}\n开拍前由导演、摄影、商品负责人对照最终脚本逐项确认。`;break}
      case"shot-list":{
        const lines=(v.script||"").split(/\n+/).map(x=>x.trim()).filter(Boolean);
        const defaultShots=["场景建立：地点与使用情境","人物/手部动作：正在完成什么任务","商品全貌：在售SKU和包装","关键细节：材质、尺寸或功能点","连续演示：完整操作过程","证据镜头：条件、测量和结果","限制说明：适用范围/规格标签","行动提示：下一步与商品页"];
        text=`现场镜头清单｜SKU：${v.product||p.sku}｜画幅：${v.format||"竖屏 9:16"}\n\n${[...lines,...defaultShots].slice(0,Math.max(8,lines.length)).map((s,i)=>`□ ${String(i+1).padStart(2,"0")} ${s}\n   景别：${i<2?"全景/中景":i<6?"近景/特写":"中近景"} ｜ 机位：稳定、对焦主体\n   检查：${i===5?(v.proof||"保留完整条件和演示步骤"):i===7?(v.limits||"字幕和商品页承接准确"):"构图留安全区，画面与实际SKU一致"}\n   记录：□可用 □补拍 ｜ 素材文件名：________\n`).join("\n")}\n收工前确认：全部关键镜头齐全；双份备份；抽样回放；场记同步；卡片核验后再格式化。`;break}
      case"shoot-plan":{
        const duration=Number(v.duration)||4,scenes=Number(v.scenes)||1,takes=Number(v.takes)||1,buffer=Number(v.buffer)||0;
        const estimated=duration*60-buffer;const perScene=scenes?Math.floor(estimated/scenes):0;
        text=`拍摄与设备准备表｜${v.date||"日期待定"}\n预计可用拍摄时间：${duration} 小时（含 ${buffer} 分钟缓冲）\n场景数：${scenes} · 每场预留约 ${perScene} 分钟\n估算主要尝试数：${scenes*takes} 组（不含补镜头；按脚本复杂度调整）\n\n设备：${v.camera||"待确认"}\n声音：${v.audio||"待确认；必须现场监听并录制测试片段"}\n存储与双备份：${v.storage||"指定负责人、两处独立存储并抽样验证"}\n\n拍前 15 分钟：□商品SKU和包装 □镜头清洁 □电池/卡/空间 □帧率和画幅 □对焦曝光白平衡 □录音监听 □灯光和反光 □场地/肖像许可 □道具连续性 □紧急联系人。\n每场收尾：□镜头覆盖核对 □标记补拍 □口播干净版 □备份与回放 □场记更新。\n建议缓冲：环境调整、演员等候、产品清洁和重录均需预留；估算不是实际工期承诺。`;break}
      case"production-call":text=`拍摄通告｜${v.date||"日期待定"}｜${v.callTime||"集合时间待定"}\n地点与进场：${v.location||"待确认"}\n现场负责人：${v.contact||"待确认"}\n人员与集合安排：\n${v.crew||"待补人员及到场时间"}\n场次顺序：${v.schedule||"按镜头和场地条件确认"}\n道具与设备：${v.props||"待确认"}\n授权确认人：${v.permissions||"待指定"}\n安全与应急：${v.safety||"待确认交通、天气、场地规范、休息和紧急联系人"}\n\n请勿在公开页面或公共设备保存私人住址、个人手机号等敏感信息。通告仅分享给有工作需要且有权限的人员。`;break;
      case"caption-studio":{
        const max=Math.min(40,Math.max(6,Number(v.pace)||18));
        const sentences=(v.spoken||"").split(/(?<=[。！？!?；;])|\n+/).map(x=>x.trim()).filter(Boolean);
        const terms=(v.keywords||"").split(/[,，]/).map(x=>x.trim()).filter(Boolean);
        text=`字幕整理稿｜格式：${v.style||"逐句"}｜每行参考不超过 ${max} 个字\n${sentences.map((s,i)=>`[${String(i+1).padStart(2,"0")}] ${s}`).join("\n")||"请填写口播原文后生成。"}\n\n必须核对的专有名词/参数：${terms.join("、")||"无 / 待补"}\n需要显示的限制条件：${v.note||"如有适用范围和注意事项，请保持足够阅读时间。"}\n\n剪辑自检：逐句对照最终音轨；专有名词逐字核实；数字与商品事实卡一致；字幕处于画面安全区；手机端测试可读；敏感/效果表述由审核人核准。`;break}
      case"safety-review":{
        const textInput=v.copy||"";const patterns=[["绝对化/排他词",/最|第一|顶级|唯一|绝对|100%|永久|根治|零风险|全网最低/g],["效果保证/快速见效",/保证|包治|立刻见效|马上见效|一定有效|无效退款|彻底解决|永不/g],["比较/权威性表述",/领先|遥遥领先|权威认证|专家推荐|全网销量|国家级|最佳/g],["健康/功能疑点",/治疗|治愈|降血糖|减肥|抗癌|消炎|修复疾病|防癌/g],["稀缺/紧迫促销",/最后一天|仅剩|马上涨价|错过不再|全网仅此|限时/g]];
        const found=patterns.map(([name,regex])=>({name,matches:[...new Set((textInput.match(regex)||[]))]})).filter(x=>x.matches.length);
        text=`文案风险预检｜地区：${v.market||"待明确"}｜商品类别：${v.category||"待分类"}\n\n${found.length?found.map(x=>`⚠ 疑似词项（${x.name}）：${x.matches.join("、")}`).join("\n"):"未匹配到内置词库中的高风险关键词。"}\n\n人工逐项核对：\n□ 每项参数/功效/对比/排名是否有适用范围内证据？\n□ 文字、画面、口播和消费者整体印象是否准确？\n□ 是否省略了会实质改变判断的条件/限制？\n□ 价格、优惠门槛、库存、赠品、截止时间真实可兑现？\n□ 用户证言、肖像、音乐、商标和第三方内容是否有授权？\n□ 商品页规格、售后、库存和视频承诺是否一致？\n□ 是否符合${v.market||"目标投放地区"}适用法规、${v.category||"所属类目"}要求和平台当前规则？\n\n重要限制：这是简单本地关键词预检，可能漏报/误报；不是法律意见、平台审核结论或合规保证。敏感类目/高风险表达必须由具备资质的审核人复核。`;break}
      case"claim-library":{
        const claim={claim:v.claim,type:v.type,evidence:v.evidence,scope:v.scope,reviewer:v.reviewer,status:v.status,expiry:v.expiry,created:new Date().toISOString()};
        if(v.claim){state.claims.unshift(claim);saveState()}
        text=`宣传主张台账条目${v.claim?"已保存到本机":"（待填写）"}\n主张原文：${v.claim||"待补"}\n类别：${v.type||""}\n证据位置：${v.evidence||"待补"}\n可支持范围/限制：${v.scope||"待核实"}\n状态：${v.status||"待核验"}\n审核人/复核日：${v.reviewer||"待指定"} / ${v.expiry||"待指定"}\n\n素材或证据版本变化、商品换代、规则变化或到期时，需重新核验。`;break}
      case"landing-audit":{
        const checks=["商品SKU和在售版本一致","视频中可购买的规格/尺码/配件在页面清楚可选","价格、优惠门槛、赠品与有效期真实一致","库存、发货地、配送范围和时效可兑现","退换货、质保、售后渠道容易找到","视频的主张没有超过页面说明和证据范围","手机端CTA、商品链接和转化事件工作正常","客服人员已知视频承诺及不能承诺的边界"];
        text=`商品页上线前核验｜SKU：${v.sku||p.sku}\n页面：${v.url||"待填写"}\n价格：${v.price||"待核"}｜库存：${v.inventory||"待核"}\n配送：${v.delivery||"待核"}｜售后：${v.returns||"待核"}\n视频CTA：${v.cta||"待核"}\n核对人：${v.owner||"待指定"}\n\n${checks.map(x=>`□ ${x}`).join("\n")}\n\n保存检查结果前，请由有权限的同事实际打开页面验证；本工具不会访问或抓取URL。`;break}
      case"utm-builder":{
        try{
          const u=new URL(v.url);if(!["http:","https:"].includes(u.protocol))throw new Error("仅支持 http/https");if(u.username||u.password)throw new Error("链接中不能包含用户名或密码");
          [["utm_source",v.source],["utm_medium",v.medium],["utm_campaign",v.campaign],["utm_content",v.content],["utm_term",v.term]].forEach(([k,x])=>{if(x)u.searchParams.set(k,x)});
          text=`UTM追踪链接\n${u.toString()}\n\n字段：source=${v.source||"未填"} · medium=${v.medium||"未填"} · campaign=${v.campaign||"未填"} · content=${v.content||"未填"}\n命名责任/约定：${v.owner||"待补"}\n\n上线前请用测试链接验证跳转、编码、平台参数冲突、隐私和归因事件。不要将个人信息或秘密写入URL；归因能力取决于平台、浏览器设置和用户同意机制。`;
        }catch(e){text=`无法生成链接：${e.message}。请填写完整的 https:// 或 http:// 链接。`}
        break;
      }
      case"budget-planner":{
        const total=Math.max(0,Number(v.total)||0),days=Math.max(1,Number(v.days)||1),groups=Math.max(1,Number(v.groups)||1),reserve=Math.min(100,Math.max(0,Number(v.reserve)||0))/100;
        const usable=total*(1-reserve),perDay=usable/days,perGroup=usable/groups;
        text=`预算节奏试算（仅为规划草稿，不会创建或修改广告）\n已审批总额：${money(total)}\n应急保留：${money(total*reserve)}（${(reserve*100).toFixed(1)}%）\n计划测试可分配：${money(usable)}\n若平均分 ${days} 天：约 ${money(perDay)}/天\n若平均分 ${groups} 组：约 ${money(perGroup)}/组\n账户每日上限（审批值）：${v.dailyMax?money(v.dailyMax):"未填写"}\n负责人：${v.approver||"待确认"}\n\n暂停/升级规则：${v.stopRule||"必须在启动前书面确认"}\n\n实际预算需满足账户设置、平台币种/时区、归因窗口、审批权限与业务止损要求。未获批准前不要投放或提高预算。`;break}
      case"metrics":{
        const n=k=>Math.max(0,Number(v[k])||0),imp=n("impressions"),views=n("views"),click=n("clicks"),sessions=n("sessions"),orders=n("orders"),spend=n("spend"),revenue=n("revenue"),margin=n("contribution"),refund=n("refunds");
        const ctr=imp?click/imp*100:0,vtr=imp?views/imp*100:0,cpc=click?spend/click:0,cvr=sessions?orders/sessions*100:0,cpa=orders?spend/orders:0,roas=spend?revenue/spend:0,contributionAfter=orders*margin-spend,refundRate=orders?refund/orders*100:0;
        const diag=[];if(imp&&click/imp<.01)diag.push("点击占展示的比例偏低：先检查受众相关性、首屏信息与CTA，按平台具体口径评估，不用通用阈值替代账户基准。");if(click&&sessions/click<.7)diag.push("点击到页面访问可能有损耗：检查链接、加载速度、跳转和事件去重。");if(sessions&&orders/sessions<.02)diag.push("页面到下单需要排查商品页、价格、库存、支付体验和流量意图；先验证事件数据与样本。");if(refundRate>10)diag.push("填写数据中的退款比例需要关注：确认退款事件完整性、订单成熟度、商品体验和视频预期管理。");if(!diag.length)diag.push("输入不显示明显的机械异常；仍须对比业务自身基准、样本量、归因窗口和商品实际贡献后判断。");
        text=`指标计算｜统计口径：${v.window||"请补齐日期/时区/归因窗口"}\n展示：${imp.toLocaleString("zh-CN")}｜有效播放/展示：${vtr.toFixed(2)}%\n点击率（点击/展示）：${ctr.toFixed(2)}%\n平均点击成本：${money(cpc)}\n页面访问/点击：${click?(sessions/click*100).toFixed(2):"0.00"}%\n页面到支付率（支付/页面访问）：${cvr.toFixed(2)}%\n每支付订单广告成本：${money(cpa)}\n平台归因ROAS：${roas.toFixed(2)}x\n简化广告后贡献：${money(contributionAfter)}（每单广告前贡献 ${money(margin)} × ${orders} 单 - 广告花费）\n订单退款占比（按填入订单数粗算）：${refundRate.toFixed(2)}%\n\n诊断提醒：\n${diag.map(x=>"• "+x).join("\n")}\n\n数据边界：平台对播放、点击、访问、转化和归因收入定义可能不同；简化贡献未覆盖未输入成本、自然订单、跨渠道影响、退款成熟期和税务。没有样本和窗口时，不以结果做规模化决策。`;break;
      }
      case"creative-score":{
        const keys=["score1","score2","score3","score4","score5","score6"],labels=["开场相关性","单一卖点","真实演示","证据与条件","字幕与可读性","页面与CTA"];
        const scores=keys.map(k=>Math.min(5,Math.max(0,Number(v[k])||0))),total=scores.reduce((a,b)=>a+b,0),max=scores.length*5;
        text=`素材结构化评审｜${v.id||"未命名版本"}｜视角：${v.role||""}\n${labels.map((l,i)=>`${l}：${scores[i]}/5`).join("\n")}\n总分：${total}/${max}（仅用于团队评审对齐，不是预测投放表现的模型）\n\n优先复查：${scores.map((s,i)=>({s,l:labels[i]})).filter(x=>x.s<=2).map(x=>x.l).join("、")||"各项均达到当前团队给分；仍需审核事实与真实用户体验。"}\n未解决风险/修改动作：${v.risk||"待填写"}\n\n建议：修改后记录版本差异，并说明假设；不要把这个主观评分当成上线许可或效果保证。`;break;
      }
      case"experiment-board":{
        const item={id:v.id||`EXP-${Date.now().toString().slice(-5)}`,question:v.question,hypothesis:v.hypothesis,control:v.control,primary:v.primary,guard:v.guard,budget:Number(v.budget)||0,window:v.window,stop:v.stop,sample:v.sample,created:new Date().toISOString()};
        if(v.hypothesis){state.experiments.unshift(item);saveState()}
        text=`实验计划${v.hypothesis?"已记录到本机":"草稿"}｜${item.id}\n观察到的问题：${v.question||"待填写"}\n可证伪假设：${v.hypothesis||"待填写"}\n唯一变化 / 对照：${v.control||"待定义"}\n主指标：${v.primary||"待定义"}\n保护指标：${v.guard||"退款/毛利/客诉等需明确"}\n审批预算上限：${money(item.budget)}\n窗口/归因/时区：${v.window||"必须在启动前明确"}\n暂停规则/负责人：${v.stop||"待审批"}\n样本限制/干扰：${v.sample||"待记录"}\n\n在投放前完成审批；记录条件、时间和所有变更。结果标记支持/不支持/证据不足。`;break}
      case"retro":text=`复盘记录｜${v.period||new Date().toLocaleDateString("zh-CN")}\n业务目标 / 判定：${v.goal||"待补"}\n\n【事实与来源】\n${v.facts||"待填数值、来源、日期、口径和样本限制。"}\n\n【漏斗观察】\n${v.funnel||"展示→观看→点击→页面→支付→退款/毛利"}\n\n【可能解释（假设）】\n${v.explanation||"待写，并注明证据。"}\n\n【替代解释/混杂因素】\n${v.alternative||"待列促销、库存、时段、账户变化等。"}\n\n【决策】\n${v.decision||"保留/停止/继续验证"}\n\n【行动项】\n${v.action||"每项填写负责人、截止日和验收指标。"}\n\n会议结束前口头确认每个动作的owner、截止日期和下一次检查时间。`;break;
      default:text="暂无此工具的输出生成器。请保存资料并使用团队模板。";
    }
    state.forms[id]={...(state.forms[id]||{}),...v,_output:text};saveState();return text;
  }
  function templateText(name){return TEMPLATE_DATA[name]||""}
  async function copyText(text){
    try{await navigator.clipboard.writeText(text);toast("已复制到剪贴板")}
    catch(error){const area=document.createElement("textarea");area.value=text;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();const ok=document.execCommand("copy");area.remove();if(ok)toast("已复制到剪贴板");else toast("复制失败，请手动选择文字复制","error")}
  }
  function download(name,text,type="text/plain;charset=utf-8"){
    const blob=new Blob(["\ufeff",text],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function exportProject(){
    const payload={schema:"growth-studio-v3",exportedAt:new Date().toISOString(),state};
    download(`growth-studio-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify(payload,null,2),"application/json;charset=utf-8");
    toast("工作区备份已下载");
  }
  function exportAssets(){
    const header=["素材ID","类型","团队存储位置","授权/复用限制","审核状态","实验/结果","负责人"];
    const rows=state.assets.map(a=>[a.assetId,a.type,a.location,a.rights,a.approval,a.performance,a.owner]);
    const csvCell=value=>{let text=String(value??"");if(/^\s*[=+\-@]/.test(text))text="'"+text;return `"${text.replaceAll('"','""')}"`};
    const csv=[header,...rows].map(row=>row.map(csvCell).join(",")).join("\n");
    download("素材资产台账.csv",csv,"text/csv;charset=utf-8");
  }
  function importBackup(event){
    const file=event.target.files?.[0];if(!file)return;
    const reader=new FileReader();reader.onload=()=>{try{const raw=JSON.parse(reader.result);const incoming=raw.state||raw;if(!incoming.project||!incoming.tasks)throw new Error("文件不是增长片场工作区备份");if(!confirm("导入会覆盖当前浏览器的本地工作区。建议先导出现有备份。确定继续？"))return;state={...defaultState(),...incoming,project:{...defaultState().project,...incoming.project}};saveState();toast("工作区已导入");go("overview")}catch(e){toast(`导入失败：${e.message}`,"error")}finally{event.target.value=""}};reader.onerror=()=>toast("无法读取备份文件","error");reader.readAsText(file);
  }
  function closeMobileNav(){$("#sidebar").classList.remove("open");$("#mobileOverlay")?.classList.remove("open")}
  function help(){
    $("#modalEyebrow").textContent="快速上手 · 数据与权限边界";
    $("#modalTitle").textContent="如何把工作台用在真实项目里";
    $("#modalBody").innerHTML=`<h3>推荐的第一小时</h3><ol><li>打开“项目任务台”，补全SKU、目标、负责人和预算审批信息。</li><li>用“单品经济模型”填入实际价格、折扣、成本、履约和退款估计；让财务/经营负责人确认。</li><li>按照7阶段SOP推进，先完成商品事实与证据，再开始脚本与拍摄。</li><li>在岗位工作台点击 Skill 或工具卡，直接进入表单；生成草稿后复制、下载或打印。</li><li>每轮测试使用实验板，统一口径，在复盘里把事实、假设和决定分开写。</li><li>在设置页定期导出JSON备份；资产台账记录团队存储路径、授权和版本，不上传视频文件。</li></ol><h3>必须理解的边界</h3><ul><li>资料保存于当前浏览器，不提供账号、云同步、多人权限、自动广告投放或自动发布。</li><li>外部快捷入口只是打开官网，不代表已集成、已登录或获得账户授权。</li><li>风险预检只是简单关键词提示，不是法律意见或平台审核；敏感类目交给专业审核人。</li><li>计算器结果取决于你输入的成本、归因定义和数据成熟度，不是利润保证或投放建议。</li><li>公开 GitHub Pages 上页面和代码公开可见；不得将凭证、个人敏感信息和机密资料提交到仓库。</li></ul>`;
    $("#modal").showModal();
  }

  document.addEventListener("click",e=>{
    const navButton=e.target.closest("[data-view]");if(navButton){go(navButton.dataset.view);return}
    const goButton=e.target.closest("[data-go]");if(goButton){go(goButton.dataset.go);return}
    const toolButton=e.target.closest("[data-tool]");if(toolButton){go(`tool:${toolButton.dataset.tool}`);return}
    const roleButton=e.target.closest("[data-role]");if(roleButton){go(roleButton.dataset.role);return}
    const wfButton=e.target.closest("[data-workflow]");if(wfButton){const i=Number(wfButton.dataset.workflow);state.activeWorkflow=i;saveState();go("workflow");requestAnimationFrame(()=>$("#workflow-step-"+i)?.scrollIntoView({behavior:"smooth",block:"start"}));return}
    const templateButton=e.target.closest("[data-template]");if(templateButton){activeTemplate=templateButton.dataset.template;$$(".template-tab").forEach(b=>b.classList.toggle("active",b.dataset.template===activeTemplate));$("#templatePreview").textContent=templateText(activeTemplate);return}
    const action=e.target.closest("[data-action]");if(!action)return;
    const cmd=action.dataset.action;
    if(cmd==="export-project"){exportProject();return}
    if(cmd==="export-assets"){exportAssets();return}
    if(cmd==="print"){window.print();return}
    if(cmd==="copy-template"){copyText(templateText(activeTemplate));return}
    if(cmd==="copy-naming"){copyText(TEMPLATE_DATA["素材命名规范"]);return}
    if(cmd==="download-template"){download(`${activeTemplate}.txt`,templateText(activeTemplate));return}
    if(cmd==="copy-output"||cmd==="download-output"){const text=$(`#output-${action.dataset.id}`)?.textContent||"";if(!text){toast("先生成工作稿，再复制或下载。","warning");return}if(cmd==="copy-output")copyText(text);else download(`${toolById(action.dataset.id)?.name||"工作稿"}.txt`,text);return}
    if(cmd==="save-form"){const form=$(`[data-tool-form="${action.dataset.id}"]`);if(form){saveToolForm(form);toast("输入已保存在本机")}return}
    if(cmd==="clear-form"){const id=action.dataset.id;if(confirm("清空该工具已保存的输入和输出？")){delete state.forms[id];saveState();go(`tool:${id}`)}return}
    if(cmd==="delete-asset"){const i=Number(action.dataset.index);if(confirm("仅移除此台账索引，不会删除团队存储中的原文件。")){state.assets.splice(i,1);saveState();go("tool:asset-library")}return}
    if(cmd==="delete-experiment"){const i=Number(action.dataset.index);state.experiments.splice(i,1);saveState();go("analytics");return}
    if(cmd==="reset"){if(confirm("确定清空本浏览器中的项目、SOP进度、工具输入和索引？此操作无法撤销。请先导出备份。")){localStorage.removeItem(STORE_KEY);state=defaultState();saveState();go("overview");toast("已清空本地工作区")}return}
  });
  document.addEventListener("submit",e=>{
    const form=e.target;
    if(form.matches("[data-tool-form]")){
      e.preventDefault();const id=form.dataset.toolForm;const values=saveToolForm(form);const text=generateOutput(id,values);outputPanel(id,text);toast("已生成输出并保存输入");return;
    }
    if(form.id==="assetForm"){
      e.preventDefault();const v=getFormObject(form);state.assets.unshift({...v,created:new Date().toISOString()});saveState();toast("素材索引已保存");go("tool:asset-library");return;
    }
  });
  document.addEventListener("change",e=>{
    if(e.target.matches("[data-task]")){state.tasks[e.target.dataset.task]=e.target.checked;saveState();const step=Number(e.target.closest("[data-step]")?.dataset.step);if(!Number.isNaN(step)&&WORKFLOW[step]){$(".step-bottom .source-note",e.target.closest(".workflow-step")).textContent=stepDone(step)?"清单已勾选；请确认交付物和阶段门槛。":`已完成 ${WORKFLOW[step].checks.filter((_,j)=>state.tasks[`wf-${step}-${j}`]).length} / ${WORKFLOW[step].checks.length} 项`}return}
    if(e.target.matches("[data-quick]")){state.tasks[e.target.dataset.quick]=e.target.checked;saveState();return}
  });
  $("#mobileMenu").addEventListener("click",()=>{$("#sidebar").classList.toggle("open");$("#mobileOverlay").classList.toggle("open")});
  $("#mobileOverlay").addEventListener("click",closeMobileNav);
  $("#helpButton").addEventListener("click",help);
  $("#manageRoles").addEventListener("click",()=>go("toolbox"));
  $("#modal").addEventListener("click",e=>{if(e.target.matches("[data-close-modal]"))$("#modal").close();if(e.target===e.currentTarget)$("#modal").close()});
  document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();go("toolbox");setTimeout(()=>$("#toolSearch")?.focus(),50)}if(e.key==="Escape")closeMobileNav()});
  renderSidebar();updateNavProgress();renderOverview();
  if(loadWarning)toast("本机旧数据无法读取，已打开空白工作区；如有备份可从设置页导入。","warning");

  function toolSearchSupport(){
    const search=$("#toolSearch");if(search)search.addEventListener("input",()=>{
      const query=search.value.trim().toLowerCase();
      $$(".tool-card").forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(query));
      const sections=$$(".section-gap").filter(section=>section.querySelector(".tool-grid"));
      sections.forEach(section=>{section.hidden=!section.querySelector(".tool-grid .tool-card:not([hidden])")});
      let empty=$("#toolSearchEmpty");
      if(!empty){empty=document.createElement("div");empty.id="toolSearchEmpty";empty.className="card empty-state";empty.innerHTML="<b>没有找到匹配的工具</b>试试岗位名称、工具用途或关键词。";$("#toolSearch").closest(".view-header").after(empty)}
      empty.hidden=!!sections.some(section=>!section.hidden);
    });
  }
})();
