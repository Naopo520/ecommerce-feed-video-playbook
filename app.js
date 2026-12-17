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

  const toolField=(key,label,placeholder="",type="text",options=[])=>({key,label,placeholder,type,options});
  const guidedTool=config=>({...config,kind:"form"});
  const EXPANDED_TOOLS = [
    guidedTool({id:"creative-brief",name:"单条素材创意任务书",icon:"✳",group:"创意策划",roles:["lead","creative","director"],desc:"把用户、场景、单一主张、证据镜头和测试变量压成一页，给策划、导演和审核共同签收。",time:"6–10 分钟",output:"可拍摄创意任务书",quick:["audience","claim","proof"],fields:[toolField("audience","目标用户 / 使用场景","谁在什么情况下需要完成什么任务？"),toolField("claim","这一条只讲一个什么理由","以已核实商品事实为准"),toolField("proof","镜头如何证明","具体动作、参数标签或有条件的测试"),toolField("variable","本轮唯一测试变化","开场、画面顺序、证据呈现等"),toolField("guardrail","不能暗示 / 必须保留","适用范围、限制条件、品牌禁区","textarea")],steps:["写清一个具体用户任务，不使用空泛人群标签。","把购买理由改成可以拍到或查证的一句话。","指定一个镜头作为证据，并写明拍摄条件。","标注本轮唯一变化、对照版本和主指标。","将禁用暗示与必须保留的限制交给导演和审核。"],acceptance:"策划、导演和审核能用同一句话复述目标；主张有证据来源，且能说明不适用范围。",caution:"创意任务书不是事实证明或审核通过凭证。"}),
    guidedTool({id:"competitor-teardown",name:"竞品视频拆解卡",icon:"⌕",group:"用户与市场研究",roles:["research","creative","product"],desc:"按公开素材逐段记录信息结构、镜头证据、行动提示和可验证假设；不照搬表达或素材。",time:"8–15 分钟",output:"竞品观察与原创测试机会",quick:["source","audience","observation"],fields:[toolField("source","公开素材链接 / 编号","只记录团队获准访问的公开页面"),toolField("audience","推测服务的用户场景","标为推测，不当作事实"),toolField("observation","观察到的开场与表达","写实际画面 / 字幕，不下效果结论","textarea"),toolField("proof","对方展示了什么证据","区分演示、参数、评价和无证据主张"),toolField("opportunity","我们可以验证的差异","从自身产品事实出发")],steps:["记录来源、日期、渠道和版本，保留观察上下文。","按开场、问题、演示、证据、限制和CTA拆分。","把“看到什么”与“为什么有效”分开，后者标假设。","只提炼用户问题或结构机会，不复制台词、画面和受保护素材。","改写成自有商品可证明、可测试的一项创意假设。"],acceptance:"每条结论都标明观察或假设；至少提出一个原创测试机会并对应自有证据。",caution:"不得下载、复用或仿制未获授权的竞品素材与创意表达。"}),
    guidedTool({id:"review-coder",name:"评价主题编码卡",icon:"▤",group:"用户与市场研究",roles:["research","product","service"],desc:"把合规来源的脱敏用户表达归入可复核主题，避免把单条评论说成总体需求。",time:"5–12 分钟",output:"可追溯的主题归纳记录",quick:["source","quote","theme"],fields:[toolField("source","来源 / 日期 / 商品版本","例如：客服工单类型、取样月份"),toolField("quote","脱敏原句","先移除姓名、账号、订单号和其他身份信息","textarea"),toolField("theme","主要主题","使用场景、适配、价格、质量、配送、售后"),toolField("sample","样本范围与筛选规则","数量、时间段、纳入 / 排除条件"),toolField("interpretation","团队解释 / 待验证问题","明确这是解释，不是用户原话")],steps:["先记录来源、时间和SKU，再检查是否需要继续脱敏。","一条记录只标一个主要主题；保留去标识化编号。","遇到多主题时拆分记录，不将团队解释放在引号里。","统计重复主题前先看样本覆盖、重复用户和取样偏差。","提出待验证问题，再交给用户研究或创意岗位。"],acceptance:"原话、编码、样本边界三者可追溯；团队解释与用户证据明确分开。",caution:"不输入未脱敏个人信息、订单资料或未经授权的私聊内容。"}),
    guidedTool({id:"product-faq",name:"商品常见问题与答复卡",icon:"？",group:"商品研究",roles:["product","service","compliance"],desc:"将真实高频疑问整理成经过事实核验的简短答复、镜头证据和升级条件。",time:"8–12 分钟",output:"客服 / 视频共用FAQ草稿",quick:["question","answer","evidence"],fields:[toolField("question","用户最常问的问题","尽量保留脱敏原意"),toolField("answer","已核实的简短回答","不知道就写待确认，不要猜"),toolField("evidence","支持回答的来源","说明书、商品页、测试记录或政策版本"),toolField("limit","适用条件 / 例外情况","型号、地区、使用条件、售后边界"),toolField("escalation","何时转人工 / 专业岗位","价格争议、质量风险、敏感类目等")],steps:["从客服、评价或公开搜索问题中选取有来源的问题。","核实适用SKU、最新政策和答复来源。","先给直接答案，再补充必要条件和证据路径。","标明无结论的问题及责任人，不用推测填补空白。","把同一已核实答复同步给视频、商品页和客服使用。"],acceptance:"答复与当前商品页、说明书、售后政策一致；未知项有明确升级路径。",caution:"FAQ仅供团队草拟；消费者答复须按最新政策及授权口径确认。"}),
    guidedTool({id:"offer-matrix",name:"优惠与商品组合校验表",icon:"¥",group:"商品策略",roles:["product","lead","media"],desc:"对照商品组合、优惠门槛、单位成本和库存约束，避免视频说法与真实售卖条件不一致。",time:"6–10 分钟",output:"优惠表达与页面核对表",quick:["offer","condition","source"],fields:[toolField("offer","优惠 / 组合内容","例如：单件、套装、赠品"),toolField("condition","门槛与有效条件","适用规格、时间、地区、数量限制"),toolField("source","当前价格 / 库存来源","商品页版本、后台查询时间"),toolField("cost","优惠后的关键成本影响","有财务核准值才填写"),toolField("message","视频 / 页面准备怎么说","避免省略会改变判断的条件")],steps:["打开当前售卖页及有权限的库存 / 优惠后台。","逐项核对商品、规格、门槛、赠品和截止时间。","标记实际库存、履约、价格有效时间和负责更新人。","将优惠话术与落地页展示并排核对。","发布前由商品负责人和审核人确认同一版本。"],acceptance:"每个对外优惠表达都能对应当前页面、条件、有效期和库存来源。",caution:"不得制造虚假原价、倒计时、稀缺性或未批准优惠承诺。"}),
    guidedTool({id:"product-compare",name:"商品选型对比矩阵",icon:"▦",group:"商品策略",roles:["product","research","creative"],desc:"把本商品与替代方案按用户决策标准和证据逐项比较，避免只挑有利维度。",time:"10–15 分钟",output:"有依据的选型比较底稿",quick:["need","options","criteria"],fields:[toolField("need","用户要解决的具体任务","避免只写年龄或泛化人群"),toolField("options","比较对象 / 规格版本","本商品及真实替代选择"),toolField("criteria","用户关心的比较维度","尺寸、材质、适配、维护、交付等"),toolField("evidence","每个维度对应的证据","链接、说明书、测量方法、日期","textarea"),toolField("limits","比较限制与不确定项","条件不同、资料缺失、样本偏差")],steps:["从真实用户任务中选出少量关键比较维度。","确认比较对象是当前在售、相同或可解释的规格版本。","每个比较单元填证据来源、测量条件和日期。","对资料不齐的维度标注未知，不推断对手表现。","审核整体表达是否公平、清晰并符合当地规则。"],acceptance:"比较维度与用户任务相关；无数据项明确留空，所有数值可追溯。",caution:"不使用无法验证、贬低竞争者或误导性对比结论。"}),
    guidedTool({id:"variant-planner",name:"素材变体与拍摄矩阵",icon:"⇄",group:"创意策划",roles:["creative","director","media"],desc:"用一条控制线拆出开场、证明方式或呈现节奏的单变量素材变体，便于拍摄和后续归因。",time:"6–10 分钟",output:"素材版本矩阵与命名建议",quick:["baseline","variable","variants"],fields:[toolField("baseline","当前基准素材 / 脚本","版本号或可定位编号"),toolField("variable","这轮只改哪一个变量","开场 / 顺序 / 证据镜头 / 字幕表达"),toolField("variants","准备制作的变体","每行一版，逐条写唯一差异","textarea"),toolField("fixed","必须保持一致的条件","商品、受众、落地页、优惠、CTA等"),toolField("metric","主指标与观察窗口","采用已统一的业务口径")],steps:["冻结基准版本并保留原始工程或脚本。","选择一项本轮要验证的变化，其余条件列为固定项。","为每个变体写唯一差异、版本号和所需镜头。","检查是否能在同一窗口与同一口径下比较。","将制作成本、上线审批和停止条件纳入计划。"],acceptance:"每个变体仅一个主要差异；文件名、实验ID和观测指标能够互相对应。",caution:"多项同时改变时只能作为探索，不应宣称某一变化造成结果。"}),
    guidedTool({id:"ad-copy-variants",name:"广告文案多版本草稿",icon:"✎",group:"创意策划",roles:["creative","compliance","media"],desc:"根据同一已核实卖点生成不同表达结构的待审草稿，供人工改写与单变量测试。",time:"5–8 分钟",output:"多角度文案草稿与审核点",quick:["claim","audience","proof"],fields:[toolField("claim","已核实的单一商品事实","不可填未经证明的效果保证"),toolField("audience","目标场景 / 任务","具体到使用时刻"),toolField("proof","可展示的证据","演示、规格、文件或真实授权材料"),toolField("tone","品牌语气 / 禁用表达","例如：克制、友好；列禁区"),toolField("cta","真实可兑现的下一步","查看规格、了解规则等")],steps:["确认商品事实、当前版本、证据来源和适用条件。","按场景开头、事实解释、疑问回应三种结构起草。","每条只保留一个主张，并写清后续如何展示证据。","逐条检查绝对化、保证、促销和遗漏条件。","将通过人工复核的表达交给审核人签核后再使用。"],acceptance:"每个版本包含单一事实、相关场景和可兑现CTA，且能说明证据。",caution:"生成内容是草稿，不保证符合地区法规、类目或平台规则。"}),
    guidedTool({id:"thumbnail-plan",name:"封面与首帧构图单",icon:"▧",group:"创意策划",roles:["creative","editor","media"],desc:"让封面、静音首帧与正文主张一致，记录视觉主体、短标题、安全区和证据镜头。",time:"4–7 分钟",output:"封面 / 首帧拍摄说明",quick:["claim","subject","headline"],fields:[toolField("claim","视频正文的单一主张","确保封面不会扩大正文承诺"),toolField("subject","封面主体与动作","商品、使用场景或真实证据细节"),toolField("headline","拟用短标题","简短、具体，不写未证实结果"),toolField("safeArea","平台遮挡 / 文字安全区","按目标平台当前界面确认"),toolField("version","对应素材版本与渠道","便于审核、导出和归档")],steps:["先选正文真正能兑现的一帧，不用无关夸张画面。","确定静音首帧能让目标用户看懂场景。","标题与商品事实逐字核验，留足安全边距。","用目标手机尺寸预览遮挡、对比度和可读时间。","将封面文件与对应素材版本绑定并复核审批状态。"],acceptance:"封面不新增未经证明的承诺；手机端文字清楚，关键主体不被平台控件挡住。",caution:"平台安全区和封面规则可能变化，发布前按当前规格复核。"}),
    guidedTool({id:"scene-continuity",name:"现场连续性与道具核对表",icon:"◉",group:"制作现场",roles:["director","shooter","editor"],desc:"逐场记录SKU、道具摆放、产品状态、服装、光线和动作连续性，减少补拍与剪辑穿帮。",time:"4–8 分钟",output:"场景连续性记录",quick:["scene","sku","continuity"],fields:[toolField("scene","场次 / 镜头编号","与分镜编号对应"),toolField("sku","产品SKU / 包装版本","每场核对同一在售版本"),toolField("continuity","动作、道具与产品状态","前后镜头必须保持一致"),toolField("wardrobe","服装、手部、桌面与背景","如有出镜者确认授权"),toolField("takeLog","可用条次与问题记录","注明补拍与素材文件名","textarea")],steps:["开拍前给场景、镜头、产品状态建立编号。","首条拍摄后拍一张仅供现场对照的连续性参考照。","每次移动道具、拆封产品或改变状态后更新场记。","导演与剪辑交接时核实动作方向、手位和画面轴线。","收工前把补拍镜头和参考记录一并交给剪辑。"],acceptance:"关键镜头可按编号还原产品状态、道具位置和可用条次。",caution:"参考照和现场记录仅存放在获准团队空间，避免带入无关个人信息。"}),
    guidedTool({id:"equipment-check",name:"拍摄设备与音频检查单",icon:"▣",group:"制作现场",roles:["director","shooter"],desc:"在开机前核对设备、画幅、曝光、收音、电源、存储和备份责任。",time:"3–6 分钟",output:"开拍前技术检查清单",quick:["format","audio","storage"],fields:[toolField("format","交付画幅 / 分辨率 / 帧率","以平台当前要求和脚本用途为准"),toolField("audio","麦克风 / 监听 / 备份方案","至少录一条现场试音"),toolField("light","光线、反光和白平衡","记录不能自动恢复的设置"),toolField("power","电池、电源和备用设备","写清负责人"),toolField("storage","卡容量、双备份位置","两处独立存储并抽样播放")],steps:["核对目标平台规格和项目统一导出要求。","擦镜头、锁定帧率/白平衡，检查对焦和产品细节。","录制短测试片，佩戴耳机检查削波、风噪和环境声。","确认存储卡容量、电池和应急设备。","指定双备份责任人，收工前抽样打开文件验证。"],acceptance:"测试片在目标手机可播放，画面与声音正常；备份责任和位置已记录。",caution:"不可为赶进度清空未完成双备份核验的原始媒体卡。"}),
    guidedTool({id:"location-scout",name:"拍摄场地勘景卡",icon:"⌖",group:"制作现场",roles:["director","shooter"],desc:"提前确认场地可用时段、光线、噪声、供电、进场、隐私和拍摄许可。",time:"6–10 分钟",output:"场地可拍性与风险记录",quick:["location","time","permission"],fields:[toolField("location","场地名称 / 内部编号","不填写公开的私人住址"),toolField("time","可用时段 / 进场限制","注明时区、预约和撤场时间"),toolField("permission","拍摄、肖像、商标许可状态","负责人和文件编号"),toolField("lightNoise","自然光、混响、背景噪声","记录时段变化与备用方案"),toolField("access","供电、交通、设备与安全条件","台阶、线缆、天气、紧急出口")],steps:["确认场地管理方许可范围、时间、人数和设备限制。","在计划拍摄时段检查光线变化、噪声与人流。","确认电源、设备进场路径、卫生与消防边界。","移除无授权商标、路人肖像和敏感信息入镜风险。","准备替代场地或天气方案，并告知所有岗位。"],acceptance:"场地、时段、许可、风险和备用方案均有明确联系人及确认状态。",caution:"不得未经许可拍摄私人空间、可识别路人或受限制场所。"}),
    guidedTool({id:"edit-review",name:"粗剪与成片逐项审片单",icon:"▤",group:"剪辑包装",roles:["editor","creative","compliance"],desc:"按理解、证据、节奏、字幕、声音、权利和版本差异审片，确保审核的是最终导出。",time:"6–12 分钟",output:"可执行的审片意见与签核清单",quick:["version","reviewer","issues"],fields:[toolField("version","素材ID / 导出版本","文件名、日期、平台比例"),toolField("reviewer","审片岗位 / 目标观看设备","例如：商品、审核、手机端"),toolField("issues","问题时间码与具体描述","写清秒数、原内容、建议动作","textarea"),toolField("facts","事实、数字、SKU和条件核对","关联已批准商品证据"),toolField("rights","音乐、肖像、字体和素材许可","范围、渠道、地区、期限")],steps:["先在静音下看一遍，再听音频，最后逐句对字幕。","对照脚本、商品事实卡检查所有数字与限制条件。","记录意见时间码、风险级别、修改人和复核人。","导出后重新审片，不能沿用旧预览文件的批准。","归档审核版、最终版、差异说明和批准时间。"],acceptance:"每条意见可定位到时间码；最终导出版本与签核版本哈希或文件名一致。",caution:"该清单不能替代法律、平台或类目专业审核。"}),
    guidedTool({id:"subtitle-safe-area",name:"字幕可读性与安全区检查",icon:"T",group:"剪辑包装",roles:["editor","compliance"],desc:"评估字幕长度、停留、对比、安全区域和静音信息完整性；不自动扫描视频文件。",time:"4–7 分钟",output:"字幕排版整改清单",quick:["platform","sample","issue"],fields:[toolField("platform","发布平台 / 画面比例","例如：竖屏9:16，按当前版本规范"),toolField("sample","字幕样例或代表性句子","不粘贴未脱敏的个人信息","textarea"),toolField("issue","当前最担心的问题","遮挡、太小、太密、停留不足等"),toolField("contrast","背景与文字对比方案","描边、底板或留白方式"),toolField("critical","需要保留的限制条件","不得只在口播中快速带过")],steps:["在真实手机尺寸和目标平台界面预览。","逐屏检查行数、字符长度、阅读时间和安全边距。","检查字幕是否被按钮、描述区或动态贴纸遮挡。","静音播放，确认关键主张和必要限制仍能理解。","导出最终版后复查实际编码、字体和换行。"],acceptance:"目标手机可读；平台控件不遮字；重要限定条件获得足够停留时间。",caution:"安全区会随设备和平台更新，需按当前版本实机验证。"}),
    guidedTool({id:"export-spec",name:"多平台导出规格登记",icon:"⇧",group:"剪辑包装",roles:["editor","media"],desc:"记录各平台的画幅、尺寸、帧率、编码、字幕和封面要求，避免一个导出文件盲目复用。",time:"4–6 分钟",output:"版本化导出规格清单",quick:["platform","ratio","source"],fields:[toolField("platform","目标平台 / 版位","注明自然内容或广告版位"),toolField("ratio","画幅与像素尺寸","以当前后台支持规格为准"),toolField("source","规格来源与检查日期","平台帮助页或上传界面"),toolField("encoding","帧率 / 编码 / 音频","与剪辑工程预设对应"),toolField("caption","字幕、封面和文件大小限制","说明是否单独导出版本")],steps:["从目标账号上传界面或官方帮助页确认当前要求。","逐项记录比例、尺寸、编码、音频和文件大小限制。","为每个平台建立独立预设及清楚的文件命名。","上传前在目标设备播放并检查首尾、字幕和声音。","规则更新或上传异常后记录新版本和复核日期。"],acceptance:"每个发布版本关联明确平台、规格来源和检查日期，无通用规格臆测。",caution:"平台规格会调整，以账号实际上传界面和官方最新说明为准。"}),
    guidedTool({id:"rights-check",name:"素材授权范围核验单",icon:"◇",group:"审核风控",roles:["compliance","director","editor"],desc:"逐项核实演员、用户证言、场地、音乐、字体、商标和第三方素材的使用范围。",time:"6–10 分钟",output:"发布前权利核验底稿",quick:["asset","rightsholder","scope"],fields:[toolField("asset","素材 / 人员 / 权利项目","用内部编号，不上传合同原文"),toolField("rightsholder","权利方 / 授权文件编号","不得记录无必要的个人敏感信息"),toolField("scope","允许用途、渠道、地区和期限","明确是否包含付费广告和剪辑改编"),toolField("proof","证据存放位置 / 核验人","团队受控文件空间和责任人"),toolField("expiry","到期时间 / 续审动作","时间不明时标记阻塞")],steps:["从成片逐帧列出可识别的人、物、音乐、字体和标识。","逐份比对授权对象、渠道、地区、期限和改编权限。","确认是否允许商业用途、付费推广及跨平台投放。","把证据编号与具体镜头或时间码关联。","不明或过期项目先替换 / 删除，再由授权负责人复核。"],acceptance:"每项第三方权利均有可定位授权、适用范围、责任人和有效期。",caution:"登记不能替代法务审核，也不能扩大原授权范围。"}),
    guidedTool({id:"publish-gate",name:"发布前最终签核闸口",icon:"✓",group:"发布上线",roles:["compliance","media","lead"],desc:"将最终素材、商品页、审批、链接、预算边界和异常负责人放在同一份发布决策记录中。",time:"5–8 分钟",output:"发布 / 暂缓决定记录",quick:["version","approver","decision"],fields:[toolField("version","最终素材ID / 导出文件名","必须与已审版本一致"),toolField("approver","内容审核人与业务审批人","分别注明实际授权岗位"),toolField("decision","当前结论","通过、暂缓、退回修改","select",["待审核","通过","暂缓","退回修改"]),toolField("blocking","未关闭问题 / 证据缺口","无问题填“无”，不要留空掩盖风险"),toolField("rollback","暂停责任人 / 处理路径","错误价格、错链、客诉或跟踪中断")],steps:["确认最终导出、主张证据与审核结论是同一版本。","实测目标链接、SKU、售价、库存和客服承接。","确认预算审批、观察窗口、权限人和停止规则。","记录通过或暂缓理由、签核人及时间。","只有所有阻塞关闭后，授权操作人才能执行发布。"],acceptance:"版本、商品页、审批、预算和暂停责任均明确；阻塞项为零或结论为暂缓。",caution:"工具不发布内容、不代替审批；最终操作由有权限的人员负责。"}),
    guidedTool({id:"launch-check",name:"广告上线逐屏核对表",icon:"↗",group:"广告投放",roles:["media","lead","compliance"],desc:"上线前由操作者和复核者人工对照账户界面检查目标、素材、链接、事件、预算和排期。",time:"5–9 分钟",output:"双人复核上线记录",quick:["campaign","link","budget"],fields:[toolField("campaign","计划 / 广告组 / 素材编号","按账户真实命名填写"),toolField("link","目标链接与SKU","使用测试链接确认落地正确"),toolField("budget","审批额度 / 每日上限","只填已批准金额"),toolField("event","优化事件 / 归因窗口","抄录当前账户实际设置"),toolField("operator","操作者 / 复核者 / 检查时间","需具备相应账户权限")],steps:["核对账号、地区、目标、商品和素材版本。","核对受众、版位、事件、归因窗口、链接和落地页。","逐项核对每日与总预算、排期、币种及时区。","第二人重新检查关键字段，并记录与第一人一致。","上线后按预案检查审核状态、链接、事件回传和花费。"],acceptance:"操作者和复核者有签收记录；关键设置与审批单一致，异常停止人可联系。",caution:"不同平台账户界面和能力不同；不提供自动操作或绕过审批。"}),
    guidedTool({id:"campaign-naming",name:"广告与素材命名规则生成",icon:"⌗",group:"广告投放",roles:["media","analyst","editor"],desc:"统一项目、渠道、目标、创意变量、日期和版本字段，便于跨素材、广告和报表对账。",time:"3–5 分钟",output:"可复制的命名模板与示例",quick:["project","channel","variable"],fields:[toolField("project","项目 / SKU短码","例如：SPRING_SKU01"),toolField("channel","平台 / 版位 / 目标","使用团队统一代码"),toolField("variable","创意角度 / 唯一变量","避免模糊的final-final命名"),toolField("dateVersion","日期、版本与语言","采用团队统一格式"),toolField("constraints","字符限制 / 禁用字符","按广告平台和内部系统核对")],steps:["列出需要跨系统对应的最少识别字段。","确定字段顺序、大小写、分隔符和日期格式。","为素材、广告、实验ID建立一致映射。","检查长度、特殊字符和敏感信息。","将规范版本、owner和生效日期发给相关岗位。"],acceptance:"同一个素材在文件、实验记录和账户中可互相追踪，且命名无个人信息。",caution:"平台字符长度和禁用字符可能变化，使用前验证账户限制。"}),
    guidedTool({id:"comment-triage",name:"评论与客诉分级处理卡",icon:"♡",group:"客户与用户体验",roles:["service","compliance","product"],desc:"按事实问题、使用求助、服务投诉、内容风险和隐私风险分流，并设定响应与升级责任。",time:"5–8 分钟",output:"评论分级与响应路由",quick:["comment","category","owner"],fields:[toolField("comment","脱敏后的评论主题","不要复制姓名、账号或订单号","textarea"),toolField("category","主要问题类别","规格 / 使用 / 价格 / 配送 / 售后 / 安全 / 隐私","select",["规格适配","使用咨询","价格优惠","配送库存","售后投诉","安全风险","隐私 / 权利","其他"]),toolField("owner","负责岗位 / 升级人","按团队真实职责填写"),toolField("response","已核实的公开回复要点","不确定时不要承诺；引导安全私下联系"),toolField("urgency","响应期限 / 暂停触发条件","涉及安全、隐私或错误承诺须升级")],steps:["先删除个人信息和订单细节，记录主题而非身份。","区分普通咨询、投诉、安全风险和隐私权利问题。","只用已核实的政策和商品资料拟定回复。","涉及安全、个人信息或系统性错误时立即升级。","记录责任人、完成时间和是否需要修订视频 / FAQ。"],acceptance:"每条问题有类别、owner、回复边界和升级条件；高风险未关闭项不可视作普通评论。",caution:"不公开客户资料，不诱导用户在公开评论中披露订单或联系方式。"}),
    guidedTool({id:"response-library",name:"客服短答与升级话术卡",icon:"✉",group:"客户与用户体验",roles:["service","product","compliance"],desc:"围绕高频问题整理简洁、真实、有边界的回复和转接路径。",time:"6–10 分钟",output:"可复核的服务话术草稿",quick:["question","fact","nextStep"],fields:[toolField("question","用户问题 / 典型场景","使用脱敏后的表达"),toolField("fact","可确认的事实 / 政策","来自当前说明书、商品页或售后规则"),toolField("nextStep","用户可采取的下一步","查看规格、联系客服或按流程申请"),toolField("limit","不可承诺的事项 / 例外","库存、效果、优惠、时效等"),toolField("escalation","需升级的信号与接收岗位","安全、质量、隐私、严重投诉")],steps:["确认问题所属商品版本和政策有效时间。","用一句话先回应，再给清楚的下一步。","添加必要的条件、限制和适用人群。","标记客服不能判断的事项与升级对象。","定期检查话术是否与视频、页面和最新政策一致。"],acceptance:"话术表达清楚、无超范围承诺，且升级联系人和政策来源可追溯。",caution:"不可承诺未经批准的结果、优惠、库存或时效。"}),
    guidedTool({id:"metric-dictionary",name:"投放指标口径字典",icon:"⌁",group:"数据复盘",roles:["analyst","media","lead"],desc:"为每个指标写明事件、公式、分子分母、来源、时区、归因和解释限制。",time:"5–8 分钟",output:"团队共用指标定义卡",quick:["metric","formula","source"],fields:[toolField("metric","指标名称 / 业务用途","例如：支付CPA、有效观看率"),toolField("formula","分子、分母与计算公式","注明去重和空值规则"),toolField("source","数据源 / 字段名 / owner","广告平台、订单或财务"),toolField("window","日期、时区与归因窗口","说明数据成熟延迟"),toolField("limits","适用限制 / 不能说明什么","样本偏差、口径变化、退款滞后")],steps:["先确认该指标将支持哪一种业务决策。","写清公式、单位、事件来源和去重方法。","标注日期区间、时区、归因窗口与成熟期。","说明平台与内部订单字段不一致时如何处理。","指定口径owner、版本号和下一次复查日期。"],acceptance:"两名分析人员用同一数据能复算到一致结果，且不会把相关性解释成因果。",caution:"不同平台同名指标不一定同口径，跨平台比较前需先核实定义。"}),
    guidedTool({id:"attribution-check",name:"归因与事件质量检查单",icon:"⇄",group:"数据复盘",roles:["analyst","media"],desc:"排查事件缺失、重复、延迟、时区和归因差异，避免把追踪故障误读成素材效果。",time:"5–9 分钟",output:"事件质量排查顺序",quick:["event","source","symptom"],fields:[toolField("event","目标事件 / 业务定义","例如：支付完成，不等于点击按钮"),toolField("source","平台、站点或订单数据源","写系统名和字段，不填账户密钥"),toolField("symptom","当前异常表现","断流、重复、延迟、金额不一致等"),toolField("window","时区、窗口、去重与延迟","照当前系统配置记录"),toolField("owner","排查owner / 证据位置","技术、分析或平台支持")],steps:["用一笔经授权的测试流程验证事件触发点。","比较站点事件、订单记录和平台接收数的时间范围。","检查去重键、时区、币种、跨域和延迟处理。","确认窗口调整、隐私同意和平台处理规则。","记录修复时间；数据未稳定前暂停效果结论。"],acceptance:"事件定义、来源和已知偏差有记录；异常期间数据被标记，不混入稳定期比较。",caution:"不提交访问凭证、客户级追踪数据或不必要的个人标识。"}),
    guidedTool({id:"budget-pacing",name:"每日花费节奏与止损卡",icon:"◷",group:"广告投放",roles:["media","lead","analyst"],desc:"将获批预算拆成检查节点、预警线和暂停责任，帮助人工监控而不自动改账户。",time:"4–7 分钟",output:"预算巡检节奏与升级规则",quick:["approved","period","stop"],fields:[toolField("approved","已批准总额 / 每日上限","不可高于审批值"),toolField("period","测试起止日期 / 时区","写计划窗口和成熟期"),toolField("checkpoints","巡检时间与记录字段","花费、事件、库存、链接、审核","textarea"),toolField("stop","暂停 / 升级触发条件","错价、错链、超额、断流、客诉等"),toolField("owner","暂停权人 / 备援联系人","仅填写有实际权限的人")],steps:["把总预算、每日上限和适用周期抄自审批记录。","设定固定巡检时间，记录消耗和关键业务保护项。","划分提醒阈值与立即暂停条件，明确谁有权限执行。","异常时保留时间、版本、截图和变更审批。","结束测试后核对实际花费、退款成熟度和剩余额度。"],acceptance:"上限来自审批；巡检、升级、暂停权限和应急联系人均已确认。",caution:"本工具不读取账户或自动暂停投放；任何预算调整都需授权。"}),
    guidedTool({id:"customer-journey",name:"从看到视频到售后的旅程图",icon:"⌁",group:"用户与市场研究",roles:["research","service","product"],desc:"梳理用户在曝光、理解、点击、选规格、下单、收货和售后中的问题与团队责任。",time:"8–12 分钟",output:"跨岗位体验断点地图",quick:["audience","trigger","pain"],fields:[toolField("audience","本次关注的用户任务","具体到行为和场景"),toolField("trigger","触发用户开始了解的时刻","从观察或样本中归纳"),toolField("pain","最明显的疑问 / 摩擦点","按实际证据记录"),toolField("evidence","来源 / 样本边界","时间、渠道、筛选和限制"),toolField("owner","要接手的岗位 / 下一动作","素材、页面、客服、履约等")],steps:["以一个具体任务为主线，不把所有用户混成一个画像。","依次写曝光、观看、点击、选型、支付、收货和售后问题。","每个问题标记证据、样本边界和当前团队责任。","找出视频可解决与必须由页面 / 服务解决的边界。","选一个高频且可验证的断点，形成下一轮改进任务。"],acceptance:"每个断点有用户证据、责任岗位和下一步；不把推测当成全体用户事实。",caution:"只处理合规、去标识化的用户信息和团队已有数据。"}),
    guidedTool({id:"faq-video-map",name:"FAQ到视频镜头映射",icon:"▦",group:"创意策划",roles:["creative","product","service"],desc:"将一个已核实的高频问题映射为可拍画面、字幕、证据和限制说明。",time:"5–8 分钟",output:"用户问题—镜头—证据对照单",quick:["question","answer","shot"],fields:[toolField("question","优先回答的真实问题","来自去标识化高频主题"),toolField("answer","事实性简答","简短且可被现有资料支持"),toolField("shot","镜头中观众实际看到什么","具体操作、细节或对照条件"),toolField("proof","证据来源 / 商品版本","证据适用范围和日期"),toolField("limits","必须说清的限制 / 例外","避免绝对化表达")],steps:["先确定问题确实来自目标商品和目标人群。","用一句话写出经过商品负责人核实的答案。","选择能让观众直接看懂答案的真实镜头。","把证据和镜头所不能证明的部分同时记录。","若镜头无法呈现证据，改成页面解释或继续补证。"],acceptance:"问题、答复、镜头和证据一一对应，镜头没有超出证据支持范围。",caution:"不得用摆拍或省略关键步骤制造不真实演示。"}),
    guidedTool({id:"shoot-coverage",name:"拍摄覆盖率与补拍优先级",icon:"☷",group:"制作现场",roles:["director","shooter","editor"],desc:"对照脚本标记已拍、可用、需补拍和风险镜头，优先保住证据链和可剪辑性。",time:"4–7 分钟",output:"补拍清单与优先顺序",quick:["script","missing","deadline"],fields:[toolField("script","脚本 / 分镜版本","明确核对的版本号"),toolField("missing","缺失或不可用镜头","按镜头编号、缺失原因逐行填写","textarea"),toolField("deadline","补拍最迟时间 / 场地限制","注明不可延误的节点"),toolField("evidencePriority","必须优先覆盖的证据镜头","关系到主张真实性的画面"),toolField("owner","导演 / 摄影 / 商品核对人","明确最终确认人")],steps:["逐镜头对照最终脚本和拍摄记录。","区分必需证据镜头、解释镜头和装饰镜头。","为每个缺口标记原因、风险和是否有替代方案。","按证据缺口、时效、授权和成本确定补拍顺序。","补拍后由导演与商品负责人双人核验并更新版本。"],acceptance:"必需证据与限制镜头均有可用素材或明确阻塞决策。",caution:"不可用后期字幕掩盖关键证明过程缺失。"}),
    guidedTool({id:"handoff-card",name:"岗位交接与签收卡",icon:"⇢",group:"项目管理",roles:["lead","director","editor","analyst"],desc:"把输入版本、交付位置、未决事项和接收人写清楚，让工作从一个岗位可靠转交到下一个岗位。",time:"3–5 分钟",output:"一页式交付 / 签收记录",quick:["deliverable","owner","receiver"],fields:[toolField("deliverable","本次交付物及版本","链接或文件编号，不上传文件本体"),toolField("owner","交付人 / 完成时间","岗位或内部责任人"),toolField("receiver","接收岗位 / 需要何时确认","写明接收期限"),toolField("openIssues","未决事项 / 风险 / 依赖","无则写无；不要隐瞒阻塞","textarea"),toolField("acceptance","接收验收点 / 退回条件","便于双方用同一标准检查")],steps:["交付人列出文件名、版本、来源和可访问位置。","写明已完成范围、未完成项、风险和所需决策。","接收人按验收点确认已收到且可打开。","缺资料或格式错误时及时退回并标注具体原因。","归档签收时间、版本与下一责任人。"],acceptance:"交付人、接收人、版本、位置和验收结果完整，阻塞项有责任人与期限。",caution:"交接记录不要放入公开链接中的凭证或未授权个人信息。"}),
    guidedTool({id:"experiment-readout",name:"实验结果读数与结论边界",icon:"⌁",group:"数据复盘",roles:["analyst","media","creative"],desc:"把结果按预设主指标、保护指标和窗口整理，明确支持、不支持或证据不足。",time:"6–10 分钟",output:"带边界的实验结论草稿",quick:["question","result","decision"],fields:[toolField("question","原始假设 / 对照和唯一变量","沿用实验开始前冻结的版本"),toolField("result","结果数据 / 同口径来源","附分母、窗口、时区和样本","textarea"),toolField("decision","初步结论","支持、不支持、证据不足","select",["待判定","方向性支持","未观察到支持","证据不足","因数据问题暂停"]),toolField("confounders","样本限制 / 其他变化","预算、库存、促销、时段、受众等"),toolField("next","下一轮最小验证动作","负责人、日期、验收口径")],steps:["核对结果窗口、时区、归因、事件定义与实验计划一致。","先报告分子、分母和绝对量，再报告比率。","同时检查保护指标、退款成熟期和样本限制。","将观察事实、可能解释和决定分成三栏。","证据不足时明确保留不确定性，设计下一步而非硬判胜负。"],acceptance:"结论只对应预先定义的主指标和观察窗口；所有偏差与替代解释均有记录。",caution:"小样本或多变量变动不能支持因果和规模化结论。"}),
    guidedTool({id:"weekly-planner",name:"一周素材项目节奏表",icon:"◷",group:"项目管理",roles:["lead","director","media"],desc:"将七阶段工作拆成周内里程碑、负责人、阻塞和决策点，避免只排拍摄日不排审核与数据复盘。",time:"5–8 分钟",output:"周计划与依赖提示",quick:["goal","deadline","owner"],fields:[toolField("goal","本周唯一交付目标","用可验收交付物描述"),toolField("deadline","计划周期 / 上线节点","填日期和时区"),toolField("owner","项目负责人 / 审批人","每个阶段只指定一个最终owner"),toolField("dependencies","关键依赖与接收岗位","商品证据、授权、库存、拍摄资源等","textarea"),toolField("risks","主要阻塞 / 预留缓冲","写决策人和最晚处理日期")],steps:["从上线日期倒推审核、剪辑、拍摄、脚本和证据冻结点。","每个里程碑写可交付文件或签核记录，不只写会议。","标记依赖关系、接收岗位、审批人与最晚确认时间。","为授权、补拍、平台审核和数据延迟留出缓冲。","每次周会先关闭阻塞，再重新确认下一节点责任人。"],acceptance:"每项里程碑有唯一owner、期限、交付物和验收人；关键依赖有提前量。",caution:"日期是规划假设，需结合团队实际审批和平台审核周期调整。"}),
    guidedTool({id:"risk-register",name:"项目风险与应急联系人表",icon:"△",group:"项目管理",roles:["lead","compliance","media"],desc:"预先登记风险信号、影响范围、预防动作、暂停权人和沟通路径。",time:"5–8 分钟",output:"可执行的风险应对记录",quick:["risk","trigger","owner"],fields:[toolField("risk","具体风险 / 影响范围","例如：错价、授权到期、缺货、追踪断流"),toolField("trigger","可观察的触发信号","何时判定为发生"),toolField("owner","判断 / 暂停责任人","需有实际权限"),toolField("response","立即动作与沟通路径","停止、保留证据、联系岗位","textarea"),toolField("prevention","预防检查 / 复查日期","可执行的日常控制")],steps:["用可观察信号描述风险，避免“注意风险”之类空话。","评估影响的素材版本、渠道、预算和消费者范围。","明确谁能暂停、谁负责对外沟通、谁负责复盘。","写出应急动作、证据留存位置和升级时限。","发布前复核联系人权限，风险变化后更新记录。"],acceptance:"每项高影响风险都有触发信号、暂停权人、处理步骤和复核时间。",caution:"风险表不能替代组织的正式应急、法务或安全预案。"}),
    guidedTool({id:"asset-retention",name:"素材归档与复用权限核对",icon:"▤",group:"资产管理",roles:["editor","compliance","director"],desc:"为最终素材确定版本命名、受控位置、复用范围、权利到期和删除 / 冻结动作。",time:"5–8 分钟",output:"可持续维护的资产归档规则",quick:["asset","location","reuse"],fields:[toolField("asset","素材ID / 版本 / SKU","链接到审核完成的最终版本"),toolField("location","团队受控存储位置","确认接收岗位有权限"),toolField("reuse","允许复用的渠道、地区和用途","按授权原文范围填写"),toolField("expiry","复核 / 到期日期","不明则标记不得复用"),toolField("owner","归档责任人 / 失效动作","过期后暂停、替换或重新核验")],steps:["归档原始素材、工程文件、成片、脚本和审核记录的对应关系。","核对音乐、人物、场地、商品版本等全部授权期限。","使用可检索命名和统一目录，避免多人覆盖同名文件。","为授权到期和产品换代设复核日期及失效动作。","抽样检查权限、文件可打开性和备份状态。"],acceptance:"素材可以按版本找到；授权范围、到期日、owner和复用限制明确。",caution:"只保存文件索引与权限说明；不要公开个人信息、凭证或未授权媒体。"})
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
    ...EXPANDED_TOOLS,
  ];

  const ROLE_MANUAL = {
    lead:{steps:["启动前确认SKU、地区、渠道、上线日、业务目标和最终决策人。","用单位经济表核实收入、优惠、全部可变成本与退款成熟期；缺数标为阻塞。","建立责任矩阵：每个交付物有唯一owner、审批人、接收人和日期。","每次评审只处理事实、风险、决策和行动，不以“感觉不错”代替验收。","上线期间按约定巡检预算、库存、链接、审核、事件和用户反馈。","复盘时冻结同口径数据；把观察、解释、决定和下一动作分开记录。"],acceptance:["主目标、主指标、保护指标和数据来源明确。","预算审批、每日上限、暂停权人和应急联系人明确。","所有关键交付物有责任人、版本、期限和接收签收。"],handoff:"把项目简报、成本来源、决策记录、风险表和下一次检查时间交给所有owner。"},
    product:{steps:["冻结在售SKU、包装、说明书、商品页和核验日期。","逐条记录参数、来源、版本、适用范围、限制和核实人。","从公开且合规的数据整理价格、库存、规格和售后政策。","审查每条视频主张是否被当前证据完整支持，不支持就改写或暂停。","把规格疑问和真实异议转换成FAQ、对照表及可拍证据镜头。","发布前再次核对商品页版本、优惠条件、履约和客服答复。"],acceptance:["事实卡所有数字能追溯至来源和日期。","核心主张写明能证明什么、不能证明什么。","视频、商品页、库存和客服口径在同一SKU版本上对齐。"],handoff:"交付已核验事实卡、来源位置、FAQ、页面变更项和仍未解决的证据缺口。"},
    research:{steps:["先定义研究问题和决策用途，避免为了“做画像”而泛化采集。","制定样本来源、时间范围、纳入排除规则和样本量记录方式。","将用户原话去标识化后逐条编码，保留来源编号与语境。","分别标记观察、解释和待验证假设；不把个例写成总体结论。","把高频场景、任务、异议和替代方案交叉核对。","挑选可被视频或页面验证的一个问题，设计后续检验。"],acceptance:["样本边界、来源、日期和偏差说明完整。","用户原话、团队解释和假设明显区分。","洞察能落到可验证动作，而不是敏感属性推断。"],handoff:"交付脱敏样本索引、主题编码、场景卡、异议排序及下一轮验证问题。"},
    creative:{steps:["从经核实的人群场景中选一个明确任务和真实问题。","每条素材确定一个购买理由、一个主要证据和一个下一步。","先写可证伪假设，再准备互不重复的创意方向。","按秒点编排开场、问题、演示、证据限制与CTA。","逐镜头确认画面能证明对应台词；缺证据就调整主张。","冻结脚本版本、变量、对照、审核禁区和拍摄交接。"],acceptance:["前三秒关联目标用户且后续镜头兑现开场。","脚本每段只有一个主要信息，证据和限制都可见。","对照版本只改变预设变量，主指标与保护指标明确。"],handoff:"给导演交付脚本、分镜意图、证据清单、禁用表达、版本号和唯一变量。"},
    director:{steps:["先读项目简报、事实卡、脚本和审核限制，列出缺失项。","按场地、演员、道具、SKU状态、光线和授权拆分场次。","将必需证据镜头排在装饰镜头前，为补拍和转场留缓冲。","发布通告，明确集合、职责、拍摄顺序、安全和应急联系人。","每场核对连续性、条次、场记和镜头覆盖，及时决策补拍。","收工时三方核验素材、授权记录、双备份和未解决问题。"],acceptance:["每个必需镜头对应脚本主张或限制说明。","场地、人像、音乐、商标和道具许可都能追溯。","素材复制到两个受控位置并抽样播放后才清卡。"],handoff:"把场记、可用条次、缺镜头、授权范围和双备份位置交给剪辑并签收。"},
    shooter:{steps:["按通告核对镜头、SKU、器材、电池、卡空间和备份人。","按平台规格设置画幅、帧率、分辨率、曝光、白平衡和对焦。","录制短测试片，检查画面细节、反光、字幕留白和声音峰值。","先拍证据动作的完整连续过程，再补特写、环境和封面镜头。","每条记录镜头号、条次、可用状态、设置变化和补拍原因。","收工双份备份、抽样播放并将卡片核验结果交接。"],acceptance:["关键商品细节可辨认，曝光和焦点稳定，收音可用。","操作步骤完整；不会通过剪切制造不真实结果。","素材编号、场记和备份路径可以相互对应。"],handoff:"交付原始卡结构、镜头日志、测试设置、问题条次和备份核验记录。"},
    editor:{steps:["签收脚本、原片、镜头日志、证据卡、授权和版本限制。","先按信息逻辑完成粗剪，确保用户问题、演示、证据和限制齐全。","逐字核对字幕、数字、SKU、价格、条件和最终口播。","做手机端静音观看、字幕安全区、声音、节奏和权利检查。","每个变体仅改预设变量；记录工程、素材和导出差异。","最终导出后重新审片，签核该文件版本并归档工程。"],acceptance:["最终画面没有新增主张，且文字、声音、证据彼此一致。","字幕能读、关键条件停留足够，音乐和素材许可有效。","最终导出文件与审核签核版一一匹配。"],handoff:"交付最终导出、工程、字幕、版本差异、授权索引和审核签核编号。"},
    compliance:{steps:["确认目标地区、商品类目、渠道、投放版本和适用审查规则。","从口播、字幕、封面、画面、音乐、页面逐项抽取显性与隐含主张。","核对证据、来源、授权、适用人群、期限和不能支持的范围。","重点审查对比、排名、功效、价格、稀缺性、用户证言和敏感信息。","将每条意见定位到时间码或具体文案，标明风险、修改人和期限。","对最终导出版本复审并记录通过、暂缓或退回理由。"],acceptance:["每条实质主张有匹配证据与适用范围。","人物、场地、音乐、字体、商标与用户内容的权利已核实。","正式签核关联最终导出文件，而非旧预览或脚本。"],handoff:"交付签核版本、修改记录、证据台账、授权有效期和未关闭风险的阻塞决定。"},
    media:{steps:["确认有权限的账户、目标事件、地区、受众、版位和观察窗口。","根据单位经济与审批单制定不超过授权的测试预算和止损规则。","将素材ID、实验ID、链接、UTM、落地页和账户设置做一一映射。","上线前由操作者和复核者双人核对目标、版本、链接、事件与预算。","上线后按固定频率记录花费、审核、库存、链接、事件和异常。","窗口结束冻结导出，保留时区、归因定义、变更日志和批准记录。"],acceptance:["预算和调整都有审批来源，停止权限及备援明确。","上线设置与签核素材、实验计划和商品页版本一致。","数据导出含窗口、币种、时区、事件口径和变更说明。"],handoff:"交付账户设置核对、素材映射、预算日志、监控异常和同口径数据快照。"},
    analyst:{steps:["复核事件定义、分子分母、去重规则、归因窗口、时区和币种。","先检查数据完整性、延迟、异常跳变、重复和订单成熟度。","按曝光、观看、点击、页面、支付、退款和贡献逐段拆漏斗。","同时报告绝对量、比例、样本限制和保护指标。","把观察事实与可能解释分开，并列出至少一个替代解释。","形成可执行决定和下一轮验证计划，保留可复算数据快照。"],acceptance:["每个指标都能追溯到源字段、公式和观测窗口。","结论不越过样本量、实验设计和归因能力边界。","下一步包含变量、owner、时间点和验收指标。"],handoff:"交付数据字典、过滤规则、版本映射、结论边界和可复算导出。"},
    service:{steps:["按SKU和时间段整理咨询、评论、售后主题并删除身份字段。","将问题分类为使用、规格、价格、配送、质量、退款或安全风险。","使用最新商品页和售后政策起草短答，不承诺未批准事项。","识别安全、隐私、质量或系统性误导问题并走升级路径。","定期将重复异议和退款原因反馈给商品、创意与审核岗位。","复核视频预期与客服承接一致，记录修改、owner和关闭日期。"],acceptance:["回复依据和适用范围明确，敏感问题有升级人。","反馈是可追溯主题，不含不必要个人信息。","视频、页面、客服和实际履约承诺一致。"],handoff:"交付脱敏主题、已核实FAQ、客诉风险、升级记录和需要修改的素材/页面清单。"}
  };

  const ROLE_SKILLS = {
    lead:[["目标拆解与立项","brief"],["依赖排期与里程碑","weekly-planner"],["单位经济与成本底线","unit-economics"],["预算节奏与止损","budget-pacing"],["风险识别与升级","risk-register"],["跨岗交接与签收","handoff-card"],["实验假设与资源决策","experiment-board"],["发布就绪度检查","launch-check"],["复盘与下一轮优先级","retro"],["审批链与决策权限矩阵","handoff-card"],["资源负载与团队产能盘点","weekly-planner"],["阶段依赖与关键路径","risk-register"],["会议决议、责任人和截止期","handoff-card"],["预算变更与超支审批","budget-pacing"],["目标指标树与保护指标","metric-dictionary"],["上线异常响应和暂停机制","risk-register"],["素材复用周期与到期提醒","asset-retention"],["项目结项与下一轮优先级","retro"]],
    product:[["商品版本与事实核验","product-card"],["主张证据链管理","claim-library"],["评价主题归纳","review-coder"],["规格与替代品比较","product-compare"],["优惠与组合条件核对","offer-matrix"],["商品FAQ与升级边界","product-faq"],["商品页与视频一致性","landing-audit"],["单品成本和贡献测算","unit-economics"],["用户原话与异议归纳","voice-mining"],["SKU批次、包装和版本追溯","product-card"],["参数单位、规格和适配校验","product-compare"],["价格历史与促销时间窗核验","offer-matrix"],["库存、发货和履约风险检查","product-faq"],["材质、认证和测试文件索引","claim-library"],["保修、退换和售后边界整理","product-faq"],["商品差异点与证据匹配","claim-library"],["商品上架信息巡检","landing-audit"],["退货原因与商品问题归因","review-coder"]],
    research:[["研究问题与原话整理","voice-mining"],["样本边界与主题编码","review-coder"],["用户任务与场景画布","audience-map"],["购买到售后旅程分析","customer-journey"],["异议分类与证据需求","objection-map"],["公开竞品素材拆解","competitor-teardown"],["洞察转可证伪假设","angle-matrix"],["实验设计与变量控制","experiment-board"],["证据缺口与待验证问题","product-faq"],["半结构访谈提纲与追问","voice-mining"],["样本招募条件与排除标准","audience-map"],["访谈告知、同意和脱敏","review-coder"],["研究来源、日期和版本台账","competitor-teardown"],["搜索词与用户问题聚类","objection-map"],["多研究员编码一致性复核","review-coder"],["场景机会优先级排序","angle-matrix"],["洞察评审与反证清单","experiment-board"],["结论范围、偏差和局限表达","retro"]],
    creative:[["创意任务书与单一主张","creative-brief"],["开场钩子与场景相关性","hook-lab"],["短视频脚本与节奏结构","script-builder"],["脚本转分镜与画面调度","storyboard"],["脚本覆盖与镜头拆解","shot-list"],["单变量素材变体设计","variant-planner"],["多版本广告文案","ad-copy-variants"],["封面首帧与安全区规划","thumbnail-plan"],["FAQ问题转可拍镜头","faq-video-map"],["前三秒开场的多角度写法","hook-lab"],["目标用户与画面场景匹配","audience-map"],["口播节奏、信息密度和停顿","script-builder"],["单条视频的主张排序","angle-matrix"],["证据镜头与字幕逐句对照","faq-video-map"],["CTA动作、时机和页面承接","ad-copy-variants"],["竖屏多版位画面安全区","thumbnail-plan"],["真实UGC语言与原创表达","ad-copy-variants"],["跨商品复用角度的事实改写","creative-brief"]],
    director:[["周排期与拍摄依赖","weekly-planner"],["拍摄通告与人员调度","production-call"],["场地勘景与备选方案","location-scout"],["脚本分镜与机位计划","storyboard"],["镜头单与证据覆盖","shot-list"],["拍摄日程与设备安排","shoot-plan"],["场次连续性和场记","scene-continuity"],["开拍设备与音频检查","equipment-check"],["漏拍识别与补拍排序","shoot-coverage"],["场地使用许可与拍摄安全确认","location-scout"],["通告单、集合时间和联络树","production-call"],["场景转换、走位和转场耗时","shoot-plan"],["演员、出镜人和授权状态协调","rights-check"],["服化道清单与镜头连续性","scene-continuity"],["天气、设备和人员应急预案","risk-register"],["现场回看与素材验收","shoot-coverage"],["原片双备份和交接签收","asset-library"],["拍摄时长、成本和补拍控制","budget-planner"]],
    shooter:[["拍摄设备与音频测试","equipment-check"],["场地光线与收音勘察","location-scout"],["场次、道具与手部连续性","scene-continuity"],["拍摄时间与备份计划","shoot-plan"],["景别、机位与镜头覆盖","shot-list"],["素材可用性和补拍记录","shoot-coverage"],["口播整理与字幕断句","caption-studio"],["原片和版本资产登记","asset-library"],["素材权利和复用期限","asset-retention"],["曝光、快门、帧率和白平衡","equipment-check"],["室内灯光、混色和频闪检查","location-scout"],["反光产品的布光与偏振控制","shot-list"],["手持、脚架和运动镜头稳定","shot-list"],["领夹麦、机顶麦与监听电平","equipment-check"],["口播多条录制与最佳take标记","asset-library"],["竖屏构图、字幕空间和主体留白","shot-list"],["存储卡容量、文件校验和代理","asset-library"],["不同机位的曝光和色彩匹配","scene-continuity"]],
    editor:[["粗剪逻辑与成片审片","edit-review"],["口播拆句与字幕整理","caption-studio"],["字幕安全区与手机端可读性","subtitle-safe-area"],["平台规格与多版本导出","export-spec"],["事实、主张和隐含表达预检","safety-review"],["素材权利及授权范围核验","rights-check"],["变体差异和工程版本管理","variant-planner"],["母版归档与复用权限","asset-retention"],["素材结构化评审","creative-score"],["镜头选择、节奏和叙事连贯","edit-review"],["粗剪、精剪和反馈版本管理","asset-library"],["色彩管理、肤色和产品还原","export-spec"],["口播响度、降噪和音乐避让","caption-studio"],["字幕校对、断句和阅读速度","caption-studio"],["竖版、方版和横版重构","export-spec"],["转场、动效和品牌包装统一","edit-review"],["母版、代理、工程和交付目录","asset-library"],["多语言字幕与版本校验","subtitle-safe-area"]],
    compliance:[["视频文字与画面风险预检","safety-review"],["逐条主张和证据范围审核","claim-library"],["肖像、音乐和第三方素材授权","rights-check"],["最终版本发布签核","publish-gate"],["商品页价格与承诺一致性","landing-audit"],["优惠条件和有效期核对","offer-matrix"],["风险触发与暂停责任人","risk-register"],["素材授权到期与复用限制","asset-retention"],["评论与上线后风险分类","comment-triage"],["字幕、口播、画面和标题逐项核对","safety-review"],["效果描述、比较语和绝对化用语审查","claim-library"],["用户评价、证言和案例授权核验","rights-check"],["个人信息、肖像和声音授权边界","rights-check"],["音乐字体图片的渠道与期限核对","asset-retention"],["价格、折扣、赠品和限时条件核验","offer-matrix"],["按地区、平台和商品类目升级审查","publish-gate"],["审核意见、修改版本和复核记录","publish-gate"],["上线后投诉、下架和证据保全","risk-register"]],
    media:[["保本边界与目标CPA","unit-economics"],["预算拆分与每日节奏","budget-planner"],["UTM链接和命名规则","utm-builder"],["广告组与素材命名规范","campaign-naming"],["上线前双人核验","launch-check"],["花费巡检和暂停条件","budget-pacing"],["归因窗口与事件质量检查","attribution-check"],["测试组、对照和唯一变量","experiment-board"],["漏斗成本与贡献表现","metrics"],["平台广告政策与账户资质复核","launch-check"],["广告系列、广告组和素材层级规划","campaign-naming"],["像素、转化API和事件去重验收","attribution-check"],["地区、版位和受众限制清单","launch-check"],["自然流量和付费流量口径区分","metrics"],["预算异常告警与当班处置","budget-pacing"],["创意疲劳、频次和素材轮换","creative-score"],["促销日历、库存和投放节奏联动","offer-matrix"],["扩量条件、止损阈值和审批留痕","experiment-board"]],
    analyst:[["事件、指标与计算口径字典","metric-dictionary"],["漏斗、CPA和贡献计算","metrics"],["归因、去重与数据延迟检查","attribution-check"],["素材质量的结构化评审","creative-score"],["实验结论和样本边界","experiment-readout"],["假设、对照及观察窗口","experiment-board"],["证据、解释与行动复盘","retro"],["素材版本和结果映射","campaign-naming"],["成本和贡献毛利校验","unit-economics"],["数据源、刷新频率和负责人登记","metric-dictionary"],["事件命名、参数和去重规则","attribution-check"],["仪表板筛选器、时区和口径验收","metrics"],["无效流量、异常值和缺失值检查","experiment-readout"],["新客、复购、退款和成熟期分群","metrics"],["增量测试与自然波动区分","experiment-board"],["素材、广告组和SKU维度映射","campaign-naming"],["毛利、佣金、履约和售后成本拆解","unit-economics"],["结论置信度、限制和行动建议","retro"]],
    service:[["评论、客诉与风险分级","comment-triage"],["客服答复和升级话术","response-library"],["已核实商品FAQ","product-faq"],["真实异议与证据映射","objection-map"],["曝光到售后的体验断点","customer-journey"],["评价主题与样本边界","review-coder"],["服务承诺的证据核对","claim-library"],["安全或系统问题升级","risk-register"],["客诉反馈到素材迭代","retro"],["评论情绪、紧急度和责任组分流","comment-triage"],["首响、解决时长和二次联系监控","response-library"],["退款、换货和质量投诉原因编码","review-coder"],["高风险话题的升级和暂停话术","risk-register"],["视频承诺与客服FAQ逐项对齐","product-faq"],["评价回复、隐私和平台沟通边界","response-library"],["订单、账号和联系方式脱敏","review-coder"],["客服快捷回复的版本和抽检","response-library"],["重复客诉到商品与创意闭环","retro"]],
  };
  const ROLE_TASK_TOOLS = {
    lead:["brief","unit-economics","experiment-board"],
    product:["product-card","product-faq","landing-audit"],
    research:["voice-mining","review-coder","audience-map"],
    creative:["angle-matrix","script-builder","storyboard"],
    director:["shoot-plan","production-call","shoot-coverage"],
    shooter:["equipment-check","shot-list","asset-library"],
    editor:["edit-review","caption-studio","export-spec"],
    compliance:["safety-review","rights-check","publish-gate"],
    media:["attribution-check","budget-pacing","launch-check"],
    analyst:["metric-dictionary","metrics","retro"],
    service:["comment-triage","response-library","retro"],
  };

  const WORKFLOW = [
    {phase:"阶段一 · 对齐目标",title:"建立项目边界与成本底线",duration:"0.5–1 天",owner:"项目负责人 · 商品策略",tools:["brief","unit-economics"],goal:"确定这轮项目服务哪个业务目标，允许投入多少，满足什么条件才继续。",inputs:["确认商品SKU、当前售价、库存和发货能力","查看近28天同商品/同渠道的基准数据（注明时区、归因和事件口径）","找到账户负责人、内容审核人、预算审批人和客服接口"],steps:["创建项目卡片，写清项目代号、负责人、协作人、商品SKU、销售地区与投放平台。","只选一个主目标（例如支付订单或有效线索），同时选择1–2个保护指标（退款率、客诉、毛利等）。","记录基准：素材版本、投放窗口、流量来源、展示/点击/转化事件及归因窗口；缺失就标记“无基准”，不猜数。","把售价、优惠、货品成本、佣金、物流、包装、预计退款损耗逐项填入单位经济表，检查公式和币种。","由预算审批人设定单次测试总额、每日上限、异常升级阈值与停止权限。","将关键限制（库存、禁用表述、产品版本、授权、不得触碰的账户设置）写在项目卡片顶部。"],deliverable:"项目启动简报、预算与单位经济底稿、负责人矩阵。",pitfall:"用播放量代替商业目标；把销售额当利润；启动后才发现库存或审批人不明确。",gate:"项目目标、主指标、保护指标、预算、负责人和风险升级人全部明确，才能进入商品研究。",checks:["唯一主目标与事件口径已写明","财务/经营负责人已复核单位经济假设","预算审批人、停止权限和升级联系人已指定","商品SKU、当前供给能力与风险边界已记录"]},
    {phase:"阶段二 · 商品与用户",title:"核实商品事实，找真实需求",duration:"1–2 天",owner:"商品策略 · 用户研究 · 客服",tools:["product-card","voice-mining","audience-map","objection-map"],goal:"找到一个用户确实关心、商品确实能解决、素材确实能够演示的价值点。",inputs:["现行商品详情、包装标签、说明书、参数来源和售价","去标识化的评价、客服问题、售后原因和搜索词（按权限访问）","实际在售版本、库存、配送和退换货规则"],steps:["先抄录事实，不写营销语：规格、材质、适配型号、使用方法、保养方式、限制与售后；每项都贴证据来源和版本。","从至少两个不同来源整理问题（如客服高频咨询与已审核评价主题），给每条记录标注日期、来源、上下文；删除姓名、账号、订单号、电话等个人信息。","将原话分成：触发场景、想完成的任务、当前替代办法、顾虑、选择标准、购买后反馈；同义项归并但保留原始脱敏摘录。","画出优先人群：他们在什么情境下遇到什么问题、现在怎么解决、何时会考虑商品；明确不适用人群。","挑出最多3个候选购买理由，每个都填写“主张—证据—镜头表现—适用范围—证据缺口”。","核对SKU、售卖规格、价格、赠品、优惠、库存、时效、质保和视频中的实物完全一致。"],deliverable:"商品事实卡、脱敏问题库、人群场景画布、异议地图。",pitfall:"将一个评价夸大为普遍效果；把推测的痛点说成用户原话；把未验证的供应商参数当商品事实。",gate:"至少一个候选卖点有可审查的证据和真实使用场景；若没有，回到商品策略，不进入拍摄。",checks:["所有主张能追溯到商品版本和证据来源","用户样本已去标识化且注明来源与局限","优先场景、购买理由与不适用条件已写清","价格、库存、履约、售后信息由商品负责人复核"]},
    {phase:"阶段三 · 创意与制作准备",title:"写创意假设、脚本和可执行分镜",duration:"1–2 天",owner:"创意策划 · 导演制片 · 审核",tools:["angle-matrix","hook-lab","script-builder","storyboard","shot-list","production-call"],goal:"把一个购买理由写成任何执行同事都能照着拍、审、剪的版本。",inputs:["已签核商品事实和适用范围","优先用户、实际问题和已确定主卖点","平台画幅、安全区、片长、链接形式等当前规格"],steps:["先写可验证假设：对谁、哪种表达、相对什么对照、预期影响哪个主指标。不要把“做得更好看”当测试假设。","围绕同一个主卖点提出至少3个不同开场角度：用户场景、动作演示、购买疑问；每条都写清楚受众与理由。","选定唯一主线，按“开场—情境—产品动作—证据—适用条件—下一步”填脚本；每一段标注预计秒数。","把每句口播对应到画面、镜头景别、字幕、声音、道具和素材来源。需要展示的证据必须安排镜头，不以口播代替证据。","将参数、对比、效果、优惠、评价、认证等内容逐条送审；删改或补证据后标记版本号和审核人。","为拍摄拆镜头：全景建立场景、中景交代动作、近景展示关键细节、连续镜头呈现操作、规格/限制说明、CTA。","制作拍摄通告：集合时间、地点、联系人、角色、服装、道具、设备、备选方案、授权状态、休息与场地要求。"],deliverable:"创意假设表、3个开场、定稿脚本、分镜/镜头单、审核记录和拍摄通告。",pitfall:"一个视频塞入多个利益点；测试组同时改开场、人群和优惠，结果无法归因；脚本承诺超出商品证据。",gate:"脚本画面可执行；关键主张有责任人签核；授权、场地、人员、商品版本和拍摄时间已确认。",checks:["本条只有一个主购买理由并有对应用户场景","脚本每项主张有证据，限制条件已写","对照版本、唯一变量和主指标已设定","分镜、道具、人员、授权和拍摄通告已核对"]},
    {phase:"阶段四 · 拍摄与后期",title:"现场拍摄、备份、粗剪与版本管理",duration:"0.5–2 天",owner:"导演制片 · 摄影录音 · 剪辑",tools:["shoot-plan","shot-list","caption-studio","asset-library"],goal:"获得可追溯、够覆盖、真实可信的画面素材并输出可审核母版。",inputs:["最终脚本、镜头单、拍摄通告和已批准道具/场景","具备权限且在有效期内的肖像、音乐、场地、品牌等授权","设备检查表、备用电池/存储卡和安全备份空间"],steps:["开拍前确认产品SKU、包装、清洁状态和零件齐全；对照脚本复核画面中任何可读文字与价格信息。","设备设定统一：竖屏9:16或平台指定画幅、帧率、分辨率、白平衡、曝光；录一段测试画面和环境声，当场回放确认。","按通告中的场景顺序拍，场景变更前拍一条空镜/环境声；演员身份、衣着、手部连续性和道具位置保持可剪接。","演示按真实使用流程连续拍一次，再补近景、全景和必要反应镜头；涉及对比或测试时记录条件、计时、测量工具与完整过程。","每完成一组镜头，在镜头单标记可用/需补拍并写原因。现场负责人确认关键证据镜头齐全后再撤场。","将卡内原始素材复制到两个独立位置，核对文件数量和抽样播放；只在确认双份备份后格式化介质。","剪辑先做信息顺序粗剪，再处理节奏、字幕、颜色、声音和音乐；字幕对比清晰、避开平台界面，关键事实有可读停留时间。","按规则命名脚本、工程、母版、审核版、投放版；登记修改、授权、音乐来源、导出比例、分辨率和文件哈希/位置。"],deliverable:"双份原始素材备份、剪辑工程、审阅版、版本记录、音乐与授权索引。",pitfall:"只存在一份素材；漏拍关键演示；反复转码丢失画质；用剪辑省略制造不真实结果；使用个人账号下载且无商业授权的音乐。",gate:"镜头覆盖完整、工程可打开、事实与授权能追溯、手机端字幕/声音可用，才能提交上线审核。",checks:["所有证据镜头已拍齐并完成场记","原片双位置备份且回放抽查通过","母版字幕、音频、安全区和平台规格已复核","素材版本、音乐来源和授权信息可追溯"]},
    {phase:"阶段五 · 审核与发布",title:"审文案、查权利、验链路再发布",duration:"0.5 天",owner:"审核 · 商品策略 · 投放",tools:["safety-review","claim-library","landing-audit","utm-builder"],goal:"用户看到的内容与实际商品、下单页面和服务能力一致，并留下审批记录。",inputs:["最终发布版本及所有叠字、标题、封面、配音和音乐","宣传主张证据台账、肖像/音乐/场地/素材授权","商品页、优惠规则、库存、客服与履约状态"],steps:["审核人逐帧/逐句核实主张：原文是什么、证据在哪里、能否支持该场景、是否需要限制条件和有效期。","检查绝对化、保证性、比较性、健康功效、认证背书、价格优惠、用户证言等高风险表达；由适用专业审核人按市场、类别与平台规则作最终判断。","确认每个可识别人物、声音、音乐、场地、商标、UGC和第三方素材都有足够授权；保存授权对象、媒介、用途、地区、期限和撤回条件。","移动端从视频CTA走一次真实用户路径：链接可开、SKU正确、选项可选、价格/优惠可理解、库存可售、配送退换货信息能找到。","校验像素/转化事件、UTM大小写和命名规则（若平台允许）；测试链接不含不应公开的个人信息或内部凭证。","填完签核单：文件版本、校验人、修改记录、审核时间、平台/地区、可发布渠道与有效期限。","发布后由指定同事复核实际展示、评论、声音、字幕、商品卡和客服承接；发现错误立即按预案暂停并升级。"],deliverable:"签核版视频、审核与授权证据、已验证链接、上线后巡检记录。",pitfall:"预览版过审但最终导出未复核；优惠已过期；页面售罄；剪辑/封面新增了审核未覆盖的主张。",gate:"视频版本哈希或版本号匹配审核记录；内容、权利、页面、库存和投放设置均有对应负责人确认。",checks:["最终导出版本与签核版本号/文件一致","内容主张、授权、类目和平台规则已按要求复核","商品页、价格、库存、配送和售后移动端核验通过","追踪链接和转化事件已测试且负责人批准发布"]},
    {phase:"阶段六 · 测试与监控",title:"小额验证假设，按预案观察",duration:"按预设窗口",owner:"投放 · 数据分析 · 项目负责人",tools:["unit-economics","budget-planner","experiment-board","metrics"],goal:"用合规且受控的方式判断假设是否值得继续，而非凭偶然波动追预算。",inputs:["已经审批的素材、账户目标和最高预算","已核验的归因事件、数据时区、主指标与保护指标","明确的监控值班人、异常联系链和停止权限"],steps:["在实验板登记假设、对照/变体、单一变化、主指标、保护指标、归因窗、预定样本/观察期与预算上限。","由有权限的投放负责人核对广告目标、账户/像素、商品链接、地域、人群、版位、日预算、开始/结束时间和限制条件。","先检查平台审核状态和追踪事件，再以已批准的小额测试计划启动；任何加预算必须经过授权流程。","按排班观察花费、审核、链接、库存、异常反馈、归因事件和保护指标；重要变更写入日志并注明时间。","若触发超预算、页面失效、错误承诺、客诉异常或追踪故障，按预先约定由有权限人员暂停并通知负责人，不等待日报。","到预定窗口导出同一时区、同一归因口径数据；检查缺失、重复、延迟、异常尖峰和版本混淆。","样本不足、库存变化、外部促销等干扰明显时，结论记为“暂不判断”，不是自动加预算或宣布赢家。"],deliverable:"实验登记、投放变更日志、每日监控记录、统一口径数据快照。",pitfall:"把点击归因订单当成增量订单；数据窗口不一致；预算频繁改动却不记；只看ROAS不看退款和毛利。",gate:"结论必须同时注明主指标、保护指标、窗口、预算、样本限制和数据来源。",checks:["投放预算、事件、素材、链接和权限已由负责人复核","日报数据同一时区/窗口/归因口径并记录变更","异常暂停标准、当班人和升级联系人明确","样本成熟度与保护指标满足预定决策规则"]},
    {phase:"阶段七 · 复盘与规模化",title:"诊断漏斗、形成动作、沉淀素材",duration:"1–2 小时 / 轮",owner:"数据分析 · 项目负责人 · 全体岗位",tools:["metrics","creative-score","retro","asset-library"],goal:"回答下一轮应该保留什么、修改什么、暂停什么，以及为什么。",inputs:["投放平台同口径导出、站内订单/退款/毛利信息（按授权）","各版本脚本、素材、审核、投放设置和变更日志","客服问题、页面行为、库存和促销等同期背景"],steps:["先写事实清单：曝光/有效播放、前段留存、点击、商品页事件、订单、退款、花费、贡献毛利；每个字段写分母、窗口和来源。","按漏斗定位最大断点：看不下去查开场/画面；看完不点查利益点/CTA；点进不买查商品页/价格/信任/库存；买了又退查期望管理/商品体验/履约。","对每个问题区分事实、假设、可验证证据与替代解释；避免把“受众不对”“算法不行”当没有证据的结论。","用相同标准回看创意评分：人群相关性、首屏清晰度、单一利益点、产品动作、证据质量、阅读速度、商品页承接。","选择一项最有证据的改动，写下一轮实验；保留原对照，明确负责人、预算审批、观察窗口和停止条件。","将素材原片、工程、字幕、主张证据、授权、审核、性能、失效日期存入资产台账；权限和保留期限遵循组织政策。","组织复盘：15分钟事实和异常，20分钟漏斗诊断，15分钟决策，最后逐项确认负责人、交付日期与下一次检查。"],deliverable:"一页复盘、明确的下一轮实验、已归档素材、带负责人的行动清单。",pitfall:"只挑有利时间窗；忘记成本与退款；把小样本巧合推广为普遍规律；素材授权失效后仍复用。",gate:"每个行动项有负责人、期限和验证指标；结论可追溯至同口径数据，才能进入下一轮。",checks:["展示/观看/点击/页面/成交/退款贡献的口径和来源齐全","事实、假设、替代解释和样本局限已区分","下一轮单一变量、对照和保护指标已登记","素材、授权、审核、结论和行动负责人已归档"]},
  ];

  const WORKFLOW_TOOL_EXTENSIONS = [
    ["weekly-planner","risk-register","budget-pacing","handoff-card"],
    ["product-faq","offer-matrix","product-compare","competitor-teardown","review-coder","customer-journey"],
    ["creative-brief","variant-planner","ad-copy-variants","thumbnail-plan","faq-video-map"],
    ["equipment-check","location-scout","scene-continuity","shoot-coverage","edit-review"],
    ["rights-check","publish-gate","subtitle-safe-area","export-spec","launch-check"],
    ["campaign-naming","budget-pacing","attribution-check","experiment-readout"],
    ["metric-dictionary","experiment-readout","comment-triage","response-library","asset-retention"]
  ];
  function workflowTools(index){return [...new Set([...WORKFLOW[index].tools,...WORKFLOW_TOOL_EXTENSIONS[index]])]}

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
    {name:"飞书",category:"项目协作与审批",url:"https://www.feishu.cn/",roles:["lead","product","research","creative","director","shooter","editor","compliance","media","analyst","service"],note:"适合项目文档、日历、会议纪要和跨岗签收；组织空间、审批和可见范围由管理员配置。"},
    {name:"钉钉",category:"项目协作与审批",url:"https://www.dingtalk.com/",roles:["lead","product","director","shooter","media","service"],note:"可用于团队任务、排期和审批流；外部协作者权限按组织规范设置。"},
    {name:"企业微信",category:"项目协作与审批",url:"https://work.weixin.qq.com/",roles:["lead","product","research","compliance","media","service"],note:"适合组织内沟通和客户服务协作；客户资料和聊天记录按隐私制度管理。"},
    {name:"Notion",category:"项目协作与审批",url:"https://www.notion.so/",roles:["lead","product","research","creative","director","editor","compliance","analyst"],note:"可搭建项目资料库、决策记录和复盘文档；共享前检查工作区权限。"},
    {name:"Trello",category:"项目协作与审批",url:"https://trello.com/",roles:["lead","director","creative","editor","media"],note:"用看板跟踪脚本、拍摄、审核和上线状态；不要把卡片状态当作正式签核。"},
    {name:"Asana",category:"项目协作与审批",url:"https://asana.com/",roles:["lead","director","creative","media","analyst"],note:"适合里程碑、负责人和依赖管理；按团队实际订阅和权限使用。"},
    {name:"ClickUp",category:"项目协作与审批",url:"https://clickup.com/",roles:["lead","creative","director","editor","media"],note:"可汇总任务、文档和排期；正式交付仍应遵守团队版本归档规则。"},
    {name:"Jira",category:"项目协作与审批",url:"https://www.atlassian.com/software/jira",roles:["lead","analyst","media","product"],note:"适合多依赖项目、数据/追踪问题和上线缺陷分派；按团队工作流配置。"},
    {name:"Miro",category:"项目协作与审批",url:"https://miro.com/",roles:["research","creative","lead","product"],note:"用于用户旅程、创意发散和跨岗评审；导入白板前先移除个人信息。"},
    {name:"Airtable",category:"项目协作与审批",url:"https://airtable.com/",roles:["lead","product","research","director","analyst"],note:"适合结构化管理素材、实验和样本索引；不替代团队规定的数据权限。"},
    {name:"Google Sheets",category:"项目协作与审批",url:"https://sheets.google.com/",roles:["lead","product","research","director","media","analyst","service"],note:"可将工作台导出的CSV放入团队表格协作；共享前核对链接范围和个人信息。"},
    {name:"Google Drive",category:"项目协作与审批",url:"https://drive.google.com/",roles:["lead","director","shooter","editor","compliance","analyst"],note:"用于存放获准共享的简报、工程和审核记录；公开链接可能被任何人访问。"},
    {name:"Dropbox",category:"项目协作与审批",url:"https://www.dropbox.com/",roles:["director","shooter","editor","compliance"],note:"适合大文件交接和版本归档；先确认外部接收人、链接有效期与下载权限。"},
    {name:"ChatGPT",category:"创意研究与AI辅助",url:"https://chatgpt.com/",roles:["research","creative","product","lead","service"],note:"可辅助整理公开信息、扩写创意和生成问题清单；不要粘贴客户隐私、凭证或未公开机密，事实与合规需人工核验。"},
    {name:"Claude",category:"创意研究与AI辅助",url:"https://claude.ai/",roles:["research","creative","product","compliance","analyst"],note:"可辅助长文本归纳和结构化草稿；先脱敏并按组织AI数据政策判断是否允许上传。"},
    {name:"Gemini",category:"创意研究与AI辅助",url:"https://gemini.google.com/",roles:["research","creative","product","lead"],note:"可用于创意变体与资料整理；模型输出不等于已核实商品事实或法规结论。"},
    {name:"Google Trends",category:"市场与竞品研究",url:"https://trends.google.com/trends/",roles:["research","product","creative","analyst"],note:"探索公开搜索兴趣变化；指数不是销量、市场规模、用户代表性或因果证据。"},
    {name:"百度指数",category:"市场与竞品研究",url:"https://index.baidu.com/v2/index.html",roles:["research","product","creative","analyst"],note:"查看百度搜索趋势线索；数据口径、可见范围和样本偏差需另外核实。"},
    {name:"TikTok Creative Center",category:"市场与竞品研究",url:"https://ads.tiktok.com/business/creativecenter/",roles:["research","creative","media"],note:"浏览公开趋势和广告创意示例；用于观察结构，不下载仿制未授权内容。"},
    {name:"Meta 广告资料库",category:"市场与竞品研究",url:"https://www.facebook.com/ads/library/",roles:["research","creative","compliance","media"],note:"查看公开广告信息并记录地区、时间和来源；不能据此推断对方真实投放效果。"},
    {name:"Google Ads 透明度中心",category:"市场与竞品研究",url:"https://adstransparency.google.com/",roles:["research","creative","compliance","media"],note:"查询公开广告样例；只做观察和原创测试，不复制素材或受保护表达。"},
    {name:"Google Keyword Planner",category:"市场与竞品研究",url:"https://ads.google.com/home/tools/keyword-planner/",roles:["research","product","media"],note:"规划搜索词和需求探索；账户估算不是实际销量或承诺结果。"},
    {name:"Canva",category:"视觉设计与封面",url:"https://www.canva.com/",roles:["creative","editor","product","lead"],note:"用于封面、简单版式和协同审阅；商用素材、字体及模板许可逐项核对。"},
    {name:"Figma",category:"视觉设计与封面",url:"https://www.figma.com/",roles:["creative","editor","product","compliance"],note:"适合脚本视觉稿、封面和页面协作；导出前检查组件、字体和图片权利。"},
    {name:"Adobe Express",category:"视觉设计与封面",url:"https://www.adobe.com/express/",roles:["creative","editor","product"],note:"可快速制作社媒图文和短视频包装；确认素材许可与目标平台规格。"},
    {name:"CapCut / 剪映",category:"拍摄剪辑与审片",url:"https://www.capcut.com/",roles:["editor","shooter","creative"],note:"提供剪辑和字幕制作入口；功能、云端处理、商业音乐许可因地区和版本而异。"},
    {name:"Adobe Premiere Pro",category:"拍摄剪辑与审片",url:"https://www.adobe.com/products/premiere.html",roles:["editor","director"],note:"专业剪辑与多版本时间线工具；按团队工程、代理文件与导出规范管理。"},
    {name:"DaVinci Resolve",category:"拍摄剪辑与审片",url:"https://www.blackmagicdesign.com/products/davinciresolve",roles:["editor","shooter"],note:"用于剪辑、调色和声音后期；先验证团队设备性能与项目协作方式。"},
    {name:"Descript",category:"拍摄剪辑与审片",url:"https://www.descript.com/",roles:["editor","creative"],note:"适合基于转录整理口播和剪辑；处理前确认语音数据上传与授权规则。"},
    {name:"Audacity",category:"拍摄剪辑与审片",url:"https://www.audacityteam.org/",roles:["shooter","editor"],note:"用于本地音频编辑和降噪；保留原始录音并记录处理版本。"},
    {name:"Frame.io",category:"拍摄剪辑与审片",url:"https://frame.io/",roles:["director","editor","compliance","lead"],note:"适合时间码批注、审片和版本反馈；审阅链接需设置正确的访问权限。"},
    {name:"Google Fonts",category:"音乐、素材与授权",url:"https://fonts.google.com/",roles:["creative","editor","compliance"],note:"查询字体并核对具体字体的许可证、嵌入方式和商用条件。"},
    {name:"Creative Commons 搜索",category:"音乐、素材与授权",url:"https://search.creativecommons.org/",roles:["creative","editor","compliance"],note:"发现可检索的开放许可素材；仍需逐个回到来源核实署名、改编和商业使用条件。"},
    {name:"Pexels",category:"音乐、素材与授权",url:"https://www.pexels.com/",roles:["creative","editor"],note:"查找可用图片/视频素材；下载前阅读当前许可并保存来源记录。"},
    {name:"Pixabay",category:"音乐、素材与授权",url:"https://pixabay.com/",roles:["creative","editor"],note:"查找图片、视频和音效线索；逐项确认许可、商标、人物和再分发限制。"},
    {name:"Epidemic Sound",category:"音乐、素材与授权",url:"https://www.epidemicsound.com/",roles:["editor","compliance","creative"],note:"音乐订阅和授权可能受频道、地区、期限和客户账户范围限制；留存许可凭证。"},
    {name:"ElevenLabs",category:"音乐、素材与授权",url:"https://elevenlabs.io/",roles:["creative","editor"],note:"语音生成/处理入口；仅使用有权使用的声音，取得必要同意并核对商业授权。"},
    {name:"Meta Ads Manager",category:"广告投放与发布",url:"https://www.facebook.com/adsmanager/",roles:["media","lead","analyst"],note:"需要账户登录和组织授权；本工作台不会连接账户、代替审批或创建广告。"},
    {name:"Meta Business Suite",category:"广告投放与发布",url:"https://business.facebook.com/",roles:["media","service","lead"],note:"管理有权限的业务资产和发布；发布前复核品牌、页面和账户权限。"},
    {name:"TikTok Ads Manager",category:"广告投放与发布",url:"https://ads.tiktok.com/",roles:["media","lead","analyst"],note:"根据投放地区选官方入口，核对账户授权、广告政策和当前事件设置。"},
    {name:"Google Ads",category:"广告投放与发布",url:"https://ads.google.com/",roles:["media","analyst","lead"],note:"需要广告账户授权；预算、受众、素材和转化操作均由获批人员执行。"},
    {name:"YouTube Studio",category:"广告投放与发布",url:"https://studio.youtube.com/",roles:["media","editor","analyst"],note:"管理自己获授权的频道内容与分析数据；发布前核对版权和受众设置。"},
    {name:"Shopify",category:"广告投放与发布",url:"https://www.shopify.com/",roles:["product","media","service"],note:"适用于使用Shopify的商家管理商品和店铺；页面入口不代表本站已连接店铺。"},
    {name:"Google Merchant Center",category:"广告投放与发布",url:"https://merchants.google.com/",roles:["product","media"],note:"管理获授权的商品数据源；按当前政策核实价格、库存与商品信息同步。"},
    {name:"Google Analytics",category:"数据分析与追踪",url:"https://analytics.google.com/",roles:["analyst","media","lead"],note:"需有分析账号权限；事件、归因和隐私设置按组织与地区要求配置。"},
    {name:"Looker Studio",category:"数据分析与追踪",url:"https://lookerstudio.google.com/",roles:["analyst","lead","media"],note:"可连接获准的数据源做报表；分享报表前检查数据源凭证和查看者权限。"},
    {name:"Google Tag Manager",category:"数据分析与追踪",url:"https://tagmanager.google.com/",roles:["analyst","media"],note:"仅由获授权的技术/分析人员发布标签；变更前走测试、审批和回滚流程。"},
    {name:"Google Tag Assistant",category:"数据分析与追踪",url:"https://tagassistant.google.com/",roles:["analyst","media"],note:"辅助验证标签触发；测试站点和事件数据应遵守隐私同意及内部规范。"},
    {name:"Microsoft Clarity",category:"数据分析与追踪",url:"https://clarity.microsoft.com/",roles:["analyst","product","research"],note:"用于网站体验诊断；启用前确认同意机制、敏感字段屏蔽和录制策略。"},
    {name:"Hotjar",category:"数据分析与追踪",url:"https://www.hotjar.com/",roles:["analyst","product","research"],note:"用于用户体验反馈与行为分析；开启录制/问卷前配置脱敏、告知与权限。"},
    {name:"Slack",category:"项目协作与审批",url:"https://slack.com/",roles:["lead","product","research","creative","director","shooter","editor","compliance","media","analyst","service"],note:"适合跨岗频道沟通和决策同步；关键审批结论仍需进入正式记录，勿在公开频道分享客户资料。"},
    {name:"Microsoft Teams",category:"项目协作与审批",url:"https://www.microsoft.com/microsoft-teams/",roles:["lead","product","research","creative","director","shooter","editor","compliance","media","analyst","service"],note:"用于团队会议、文件协作和任务沟通；共享前核对组织租户、来宾和文件权限。"},
    {name:"monday.com",category:"项目协作与审批",url:"https://monday.com/",roles:["lead","director","creative","editor","media","analyst"],note:"可视化管理制作状态、负责人和截止日期；敏感预算与审批需使用组织认可的权限流程。"},
    {name:"Linear",category:"项目协作与审批",url:"https://linear.app/",roles:["lead","product","analyst","media","creative"],note:"适合追踪上线缺陷、数据问题和跨岗行动项；用团队约定的项目空间记录决策。"},
    {name:"Basecamp",category:"项目协作与审批",url:"https://basecamp.com/",roles:["lead","director","creative","editor","product"],note:"可集中项目讨论、交付清单和日程；外部协作者加入前确认项目访问边界。"},
    {name:"Clockify",category:"项目协作与审批",url:"https://clockify.me/",roles:["lead","director","creative","editor","shooter"],note:"记录项目阶段和拍摄工时用于复盘估算；工时数据不应用于未经告知的个人监控。"},
    {name:"Harvest",category:"项目协作与审批",url:"https://www.getharvest.com/",roles:["lead","director","creative","editor","media"],note:"跟踪项目时间和预算消耗；对外成本汇报前核对费率、税费和审批口径。"},
    {name:"Calendly",category:"项目协作与审批",url:"https://calendly.com/",roles:["lead","research","product","service"],note:"安排访谈、评审和跨岗会议；预约页面只收集必要信息并说明用途。"},
    {name:"Perplexity",category:"创意研究与AI辅助",url:"https://www.perplexity.ai/",roles:["research","product","creative","analyst","lead"],note:"辅助检索公开资料和整理来源线索；逐条打开原始出处核验，勿提交未公开信息。"},
    {name:"NotebookLM",category:"创意研究与AI辅助",url:"https://notebooklm.google.com/",roles:["research","product","lead","compliance","analyst"],note:"可基于团队提供的资料做摘要和提问；导入前确认文件授权、隐私和组织AI政策。"},
    {name:"Microsoft Copilot",category:"创意研究与AI辅助",url:"https://copilot.microsoft.com/",roles:["lead","product","research","creative","analyst"],note:"可辅助整理公开信息和草拟文档；生成内容需核实事实，企业数据保护取决于账号版本。"},
    {name:"DeepL",category:"创意研究与AI辅助",url:"https://www.deepl.com/translator",roles:["editor","creative","research","product","compliance"],note:"用于多语言草稿翻译和字幕初稿；地区表达、商品参数和法律措辞必须由母语/专业人员复核。"},
    {name:"Adobe Firefly",category:"创意研究与AI辅助",url:"https://firefly.adobe.com/",roles:["creative","editor","product","compliance"],note:"可探索视觉草稿和生成式编辑；确认账号条款、素材来源、输出用途与平台披露要求。"},
    {name:"Midjourney",category:"创意研究与AI辅助",url:"https://www.midjourney.com/",roles:["creative","editor","product"],note:"用于概念情绪板和视觉方向草图；不要把生成图当成真实商品证据，核对商业条款及肖像/商标风险。"},
    {name:"Runway",category:"创意研究与AI辅助",url:"https://runwayml.com/",roles:["creative","director","editor","shooter"],note:"可做概念预演和辅助视频处理；生成/处理内容需标明用途并检查人物、产品和权利真实性。"},
    {name:"Ideogram",category:"创意研究与AI辅助",url:"https://ideogram.ai/",roles:["creative","editor","product"],note:"用于封面和视觉方向草稿；生成的文字、商标、参数及促销信息都要人工校正。"},
    {name:"Similarweb",category:"市场与竞品研究",url:"https://www.similarweb.com/",roles:["research","product","lead","media","analyst"],note:"查看公开网站流量估算和行业线索；估算不是精确销量、广告花费或用户级数据。"},
    {name:"Semrush",category:"市场与竞品研究",url:"https://www.semrush.com/",roles:["research","product","media","analyst"],note:"辅助搜索需求和竞争页面研究；第三方估算仅作线索，需用一手业务数据验证。"},
    {name:"Ahrefs",category:"市场与竞品研究",url:"https://ahrefs.com/",roles:["research","product","media","analyst"],note:"用于公开搜索可见度和内容主题研究；不要把关键词指标直接解释成购买意图或销售额。"},
    {name:"AnswerThePublic",category:"市场与竞品研究",url:"https://answerthepublic.com/",roles:["research","creative","product"],note:"发现公开搜索问题表达，用作访谈和脚本问题线索；需确认地区、语言和样本代表性。"},
    {name:"Exploding Topics",category:"市场与竞品研究",url:"https://explodingtopics.com/",roles:["research","product","creative","lead"],note:"探索趋势主题和早期需求信号；趋势曲线不能替代品类验证、供给评估或销量数据。"},
    {name:"Pinterest Trends",category:"市场与竞品研究",url:"https://business.pinterest.com/en/trends/",roles:["research","creative","product","media"],note:"查看平台内公开趋势与季节性灵感；仅作内容研究，结合目标市场和自身受众验证。"},
    {name:"抖音电商学习中心",category:"市场与竞品研究",url:"https://school.jinritemai.com/",roles:["research","product","creative","media","service"],note:"查阅抖音电商公开学习资料和经营规则；以当前官方页面及账号实际可见政策为准。"},
    {name:"TikTok Shop Academy",category:"市场与竞品研究",url:"https://seller.tiktokglobalshop.com/business/academy",roles:["research","product","creative","media","service"],note:"查看TikTok Shop卖家教育和内容要求；按目标地区选择对应规则，不推断账号权限。"},
    {name:"Adobe Photoshop",category:"视觉设计与封面",url:"https://www.adobe.com/products/photoshop.html",roles:["creative","editor","product"],note:"用于封面、商品图和细节修整；不得通过修图制造商品不存在的功能或效果。"},
    {name:"Adobe Illustrator",category:"视觉设计与封面",url:"https://www.adobe.com/products/illustrator.html",roles:["creative","editor","product"],note:"适合矢量图标、信息图和包装示意；商品参数、标识和字体使用需经事实与授权核对。"},
    {name:"Adobe Color",category:"视觉设计与封面",url:"https://color.adobe.com/",roles:["creative","editor"],note:"辅助建立品牌色板和字幕配色；最终检查移动端对比度与无障碍可读性。"},
    {name:"Photopea",category:"视觉设计与封面",url:"https://www.photopea.com/",roles:["creative","editor","product"],note:"浏览器图像编辑入口；上传前确认文件是否包含未公开商品信息或客户数据。"},
    {name:"remove.bg",category:"视觉设计与封面",url:"https://www.remove.bg/",roles:["creative","editor","product"],note:"用于商品图背景处理；上传前检查云端处理条款，不得抠图改变产品关键属性。"},
    {name:"TinyPNG",category:"视觉设计与封面",url:"https://tinypng.com/",roles:["editor","creative","product"],note:"压缩图片和部分素材；上传前确认保密要求及文件中是否含个人信息。"},
    {name:"Coolors",category:"视觉设计与封面",url:"https://coolors.co/",roles:["creative","editor"],note:"快速探索配色方案；正式使用前与品牌规范和字幕对比度要求核对。"},
    {name:"Behance",category:"视觉设计与封面",url:"https://www.behance.net/",roles:["creative","editor","product"],note:"浏览公开设计案例获取视觉灵感；不得下载、挪用或照搬他人作品。"},
    {name:"Dribbble",category:"视觉设计与封面",url:"https://dribbble.com/",roles:["creative","editor","product"],note:"用于观察公开视觉作品与版式方向；仅作灵感研究，商用前另行取得授权。"},
    {name:"Freepik",category:"视觉设计与封面",url:"https://www.freepik.com/",roles:["creative","editor","product"],note:"提供图形和模板资源；逐项确认署名要求、商用范围、订阅状态和客户项目许可。"},
    {name:"Final Cut Pro",category:"拍摄剪辑与审片",url:"https://www.apple.com/final-cut-pro/",roles:["editor","shooter"],note:"Mac视频剪辑入口；确认团队工程兼容、字体/插件和导出预设后再交付。"},
    {name:"VEED",category:"拍摄剪辑与审片",url:"https://www.veed.io/",roles:["editor","creative","service"],note:"适合浏览器字幕和轻量剪辑；处理访谈、客户声音或未发布素材前先审查数据政策。"},
    {name:"Kapwing",category:"拍摄剪辑与审片",url:"https://www.kapwing.com/",roles:["editor","creative","service"],note:"用于轻量视频编辑、字幕和尺寸适配；云端上传需符合素材保密和授权范围。"},
    {name:"HandBrake",category:"拍摄剪辑与审片",url:"https://handbrake.fr/",roles:["editor","shooter"],note:"本地视频转码工具；保留原始母版并记录压缩参数，避免误覆盖唯一原片。"},
    {name:"Shutter Encoder",category:"拍摄剪辑与审片",url:"https://www.shutterencoder.com/",roles:["editor","shooter"],note:"用于本地转码、封装和媒体检查；先在副本测试参数，母版只读归档。"},
    {name:"OBS Studio",category:"拍摄剪辑与审片",url:"https://obsproject.com/",roles:["shooter","director","editor"],note:"可录制屏幕演示或直播测试；录屏前关闭通知并检查账户、订单和个人信息是否入镜。"},
    {name:"Riverside",category:"拍摄剪辑与审片",url:"https://riverside.fm/",roles:["director","shooter","editor","research"],note:"适合远程访谈或口播录制；录音前告知参与者并取得必要同意，设置文件访问权限。"},
    {name:"Vimeo",category:"拍摄剪辑与审片",url:"https://vimeo.com/",roles:["director","editor","compliance","lead"],note:"可用于受控视频评审与交付；分享链接前设置密码、到期时间和下载权限。"},
    {name:"Blackmagic Cloud",category:"拍摄剪辑与审片",url:"https://www.blackmagicdesign.com/products/blackmagiccloud",roles:["director","editor","shooter"],note:"用于支持的后期项目协作；按团队设备、项目文件和云端素材权限核对可用性。"},
    {name:"Wipster",category:"拍摄剪辑与审片",url:"https://www.wipster.io/",roles:["director","editor","compliance","lead"],note:"提供视频批注与审阅协作；确认审阅人范围、版本锁定和正式签核记录归档。"},
    {name:"Artlist",category:"音乐、素材与授权",url:"https://artlist.io/",roles:["editor","creative","compliance"],note:"音乐和素材许可可能因订阅、客户、频道、地区和期限而异；每次交付保存授权凭证。"},
    {name:"Musicbed",category:"音乐、素材与授权",url:"https://www.musicbed.com/",roles:["editor","creative","compliance"],note:"查询音乐许可和项目授权；核对广告投放、品牌客户、地域、周期和剪辑版本覆盖范围。"},
    {name:"Soundstripe",category:"音乐、素材与授权",url:"https://www.soundstripe.com/",roles:["editor","creative","compliance"],note:"音乐素材订阅服务；逐项确认客户项目、付费广告和频道白名单许可条件。"},
    {name:"PremiumBeat",category:"音乐、素材与授权",url:"https://www.premiumbeat.com/",roles:["editor","creative","compliance"],note:"按具体曲目核对授权类型、媒体、地区、期限和付费推广用途。"},
    {name:"Motion Array",category:"音乐、素材与授权",url:"https://motionarray.com/",roles:["editor","creative","director"],note:"提供模板、音效和素材；下载后保存许可记录并检查插件/模板的版本兼容。"},
    {name:"Envato Elements",category:"音乐、素材与授权",url:"https://elements.envato.com/",roles:["editor","creative","director"],note:"订阅素材需为具体项目注册并遵守当前许可；交付客户时保留项目和下载凭证。"},
    {name:"Unsplash",category:"音乐、素材与授权",url:"https://unsplash.com/",roles:["creative","editor","product"],note:"查找摄影参考或可用图片；仍要评估肖像、商标、商品暗示和具体使用许可。"},
    {name:"Adobe Stock",category:"音乐、素材与授权",url:"https://stock.adobe.com/",roles:["creative","editor","compliance"],note:"素材下载前核实标准/扩展许可、人数限制、编辑用途和客户项目归档要求。"},
    {name:"巨量引擎",category:"广告投放与发布",url:"https://www.oceanengine.com/",roles:["media","lead","analyst","creative"],note:"抖音等平台广告业务官方入口；账户权限、预算与发布操作由获批人员执行。"},
    {name:"抖店商家工作台",category:"广告投放与发布",url:"https://fxg.jinritemai.com/",roles:["product","media","service","lead"],note:"抖音电商商家经营入口；核对商品、库存、价格和售后政策，本站不会连接店铺。"},
    {name:"巨量算数",category:"广告投放与发布",url:"https://trendinsight.oceanengine.com/",roles:["research","creative","media","analyst"],note:"用于观察平台趋势和内容线索；趋势数据不等于转化结果或市场规模。"},
    {name:"快手磁力引擎",category:"广告投放与发布",url:"https://e.kuaishou.com/",roles:["media","lead","analyst","creative"],note:"快手广告业务入口；投放设置、素材审核和预算调整仅由有权限人员操作。"},
    {name:"小红书蒲公英",category:"广告投放与发布",url:"https://pgy.xiaohongshu.com/",roles:["media","creative","product","compliance"],note:"品牌合作和创作者合作入口；核对合作披露、素材授权和当前平台规则。"},
    {name:"小红书专业号",category:"广告投放与发布",url:"https://pro.xiaohongshu.com/",roles:["media","product","service","creative"],note:"品牌专业号服务入口；账号认证、内容发布和用户沟通遵守平台现行规则。"},
    {name:"阿里妈妈",category:"广告投放与发布",url:"https://www.alimama.com/",roles:["media","product","analyst","lead"],note:"阿里生态营销平台入口；具体产品和账户功能以登录后授权范围为准。"},
    {name:"淘宝商家中心",category:"广告投放与发布",url:"https://myseller.taobao.com/",roles:["product","media","service","analyst"],note:"商家商品和订单管理入口；保护账号、买家信息和店铺后台权限。"},
    {name:"京东商家中心",category:"广告投放与发布",url:"https://shop.jd.com/",roles:["product","media","service","analyst"],note:"京东商家服务入口；页面和经营功能按账号资质、店铺权限及当前平台规则为准。"},
    {name:"拼多多商家后台",category:"广告投放与发布",url:"https://mms.pinduoduo.com/",roles:["product","media","service","analyst"],note:"商家经营入口；确认商品信息、活动门槛、库存和售后承诺均与页面一致。"},
    {name:"Amazon Seller Central",category:"广告投放与发布",url:"https://sellercentral.amazon.com/",roles:["product","media","service","analyst"],note:"Amazon卖家后台入口；区域站点、账号权限、库存和商品政策需分别确认。"},
    {name:"Amazon Ads",category:"广告投放与发布",url:"https://advertising.amazon.com/",roles:["media","analyst","lead","creative"],note:"Amazon广告业务入口；广告账户、预算及商品目标由获批人员管理。"},
    {name:"TikTok Shop Seller Center",category:"广告投放与发布",url:"https://seller.tiktokglobalshop.com/",roles:["product","media","service","analyst"],note:"TikTok Shop卖家入口；不同国家/地区的站点和规则不同，使用前确认目标市场。"},
    {name:"Shopee Seller Centre",category:"广告投放与发布",url:"https://seller.shopee.com/",roles:["product","media","service","analyst"],note:"Shopee商家入口；按运营国家选择对应站点并核对商品、订单和广告权限。"},
    {name:"Lazada Seller Center",category:"广告投放与发布",url:"https://sellercenter.lazada.com/",roles:["product","media","service","analyst"],note:"Lazada商家入口；按国家站点和账号权限操作，营销活动以后台最新规则为准。"},
    {name:"Pinterest Ads",category:"广告投放与发布",url:"https://ads.pinterest.com/",roles:["media","creative","analyst"],note:"Pinterest广告入口；确认目标地区、账户权限、落地页和素材授权后再投放。"},
    {name:"Snapchat Ads",category:"广告投放与发布",url:"https://forbusiness.snapchat.com/advertising",roles:["media","creative","analyst"],note:"Snap广告业务入口；使用前核实地区可用性、账户权限、受众规则和素材规格。"},
    {name:"LinkedIn Campaign Manager",category:"广告投放与发布",url:"https://www.linkedin.com/campaignmanager/",roles:["media","lead","analyst","product"],note:"适用于B2B或职业人群相关业务的广告管理；不适合的商品无需使用，权限按组织设置。"},
    {name:"Microsoft Power BI",category:"数据分析与追踪",url:"https://powerbi.microsoft.com/",roles:["analyst","lead","media","product"],note:"搭建经营和投放看板；发布前核对数据刷新、行级权限、指标定义和分享范围。"},
    {name:"Tableau",category:"数据分析与追踪",url:"https://www.tableau.com/",roles:["analyst","lead","media","product"],note:"用于数据探索和可视化；仪表板需标明口径、时区、过滤条件和数据更新时间。"},
    {name:"Google BigQuery",category:"数据分析与追踪",url:"https://cloud.google.com/bigquery",roles:["analyst","media","lead"],note:"云端数据仓库服务；涉及账单、敏感数据、访问权限和保留期限时遵循组织治理流程。"},
    {name:"Amplitude",category:"数据分析与追踪",url:"https://amplitude.com/",roles:["analyst","product","media","research"],note:"产品行为分析和漏斗探索入口；事件采集需遵守用户告知、同意和隐私配置。"},
    {name:"Mixpanel",category:"数据分析与追踪",url:"https://mixpanel.com/",roles:["analyst","product","media","research"],note:"用于事件分析、分群和漏斗观察；先核对事件字典、身份合并和数据保留策略。"},
    {name:"PostHog",category:"数据分析与追踪",url:"https://posthog.com/",roles:["analyst","product","media","research"],note:"产品分析与实验工具；上线采集前复核隐私同意、敏感字段过滤和部署配置。"},
    {name:"Supermetrics",category:"数据分析与追踪",url:"https://supermetrics.com/",roles:["analyst","media","lead"],note:"可将获准的营销数据源汇总到报表；连接前检查账号授权范围与刷新费用。"},
    {name:"Datawrapper",category:"数据分析与追踪",url:"https://www.datawrapper.de/",roles:["analyst","lead","research"],note:"制作图表和数据叙事；公开分享前检查数据保密性、图表口径与注释。"},
    {name:"Metabase",category:"数据分析与追踪",url:"https://www.metabase.com/",roles:["analyst","lead","product"],note:"自助式业务数据分析平台；内部实例的数据库权限和查询结果分享按组织规则管理。"},
    {name:"Microsoft Excel",category:"数据分析与追踪",url:"https://www.microsoft.com/microsoft-365/excel",roles:["analyst","lead","product","media","service"],note:"用于CSV整理、透视分析和核对；共享文件前移除凭证、客户信息和隐藏工作表敏感数据。"},
    {name:"Snowflake",category:"数据分析与追踪",url:"https://www.snowflake.com/",roles:["analyst","lead","media"],note:"云数据平台入口；账号、仓库成本、角色授权和数据导出需由组织管理员管控。"},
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
    return {project:{name:"未命名项目",sku:"",market:"",platform:"",owner:"",deadline:"",goal:"",audience:"",offer:"",budget:"",currency:"CNY",price:"",discount:"",cogs:"",commission:"",fulfillment:"",refundRate:"",misc:""},tasks:{},forms:{},stageRecords:{},assets:[],experiments:[],claims:[],activeWorkflow:0,updatedAt:null};
  }
  function loadState(){
    const base=defaultState();
    try{
      const saved=JSON.parse(localStorage.getItem(STORE_KEY)||"null");
      if(!saved||typeof saved!=="object")return base;
      return {...base,...saved,project:{...base.project,...(saved.project||{})},tasks:saved.tasks||{},forms:saved.forms||{},stageRecords:saved.stageRecords||{},assets:Array.isArray(saved.assets)?saved.assets:[],experiments:Array.isArray(saved.experiments)?saved.experiments:[],claims:Array.isArray(saved.claims)?saved.claims:[]};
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
    $("#navToolCount").textContent=TOOLS.length;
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
    const related=TOOLS.filter(tool=>role.tools.includes(tool.id)||tool.roles.includes(role.id)).length;
    const skillCount=ROLE_SKILLS[role.id]?.length||0;
    const externalCount=EXTERNAL_TOOLS.filter(tool=>tool.roles.includes(role.id)).length;
    return `<button class="card role-card" data-role="${role.id}" style="text-align:left"><div class="role-card-top"><span class="role-symbol" style="color:${role.color}">${role.icon}</span><span class="badge gray">岗位工作台</span></div><h3>${esc(role.name)}</h3><p>${esc(role.goal)}</p><div class="role-card-footer"><span>${skillCount} 项 Skill · ${externalCount} 个外部工具</span><span>打开工作台 →</span></div></button>`;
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
    const toolIds=[...new Set([...role.tools,...TOOLS.filter(tool=>tool.roles.includes(id)).map(tool=>tool.id)])];
    const tools=toolIds.map(toolById).filter(Boolean);
    const primaryTools=tools.slice(0,8),additionalTools=tools.slice(8);
    const skillEntries=ROLE_SKILLS[id]||role.skills.map((skill,i)=>[skill,role.tools[i%role.tools.length]]);
    const externalTools=EXTERNAL_TOOLS.filter(tool=>tool.roles.includes(id));
    const externalCategories=[...new Set(externalTools.map(tool=>tool.category))];
    main.innerHTML=`<div class="view-header"><div class="role-header"><span class="role-avatar" style="color:${role.color}">${role.icon}</span><div class="role-heading"><span class="eyebrow">ROLE WORKSPACE · ${role.title}</span><h1>${esc(role.name)}</h1><p>${esc(role.goal)}</p></div></div><div class="header-actions"><button class="button" data-go="toolbox">所有岗位工具</button></div></div>
      <div class="role-kpis"><span class="role-kpi resource-kpi"><b>岗位 Skills</b>${skillEntries.length} 项 · 点击即可开练</span><span class="role-kpi resource-kpi"><b>岗位外部工具</b>${externalTools.length} 个 · 按用途分类直达</span>${role.metrics.map(m=>`<span class="role-kpi"><b>关注</b>${esc(m)}</span>`).join("")}</div>
      <div class="role-resource-grid section-gap"><section class="card card-pad role-resource-panel role-skills-panel"><div class="card-heading"><div><span class="eyebrow">SKILL LIBRARY · 一键开练</span><h2>本岗位 Skill 技能库</h2><p>共 ${skillEntries.length} 项，点击任意技能卡片，直接进入对应的实操工具。</p></div><span class="badge">${skillEntries.length} 项</span></div><div class="skill-chips role-skill-map">${skillEntries.map(([skill,toolId])=>{const linked=toolById(toolId);return `<button class="skill-chip" data-tool="${linked.id}" title="打开：${esc(linked.name)}"><span class="skill-name">${esc(skill)}</span><span class="skill-link-name">打开 ${esc(linked.name)} ↗</span></button>`}).join("")}</div></section>
      <section class="card card-pad role-resource-panel role-external-panel"><div class="card-heading"><div><span class="eyebrow">ROLE-MATCHED EXTERNAL TOOLS · 官网直达</span><h2>本岗位外部工具</h2><p>${externalTools.length} 个按本岗位筛选的官网入口；按工作用途分组，点击新标签页打开。</p></div><span class="badge gray">${externalCategories.length} 类</span></div><label class="role-external-search">⌕ <input id="roleExternalSearch" type="search" placeholder="搜索本岗位工具名称或用途…"></label><div class="role-external-groups" id="roleExternalGroups">${externalCategories.map(category=>{const group=externalTools.filter(tool=>tool.category===category);return `<section class="role-external-category"><div class="role-external-category-heading"><h3>${esc(category)}</h3><span>${group.length}</span></div><div class="role-external-links">${group.map(tool=>`<a class="role-external-link" href="${tool.url}" target="_blank" rel="noopener noreferrer" title="${esc(tool.note)}" data-role-external-item="${esc(`${tool.name} ${tool.category} ${tool.note}`.toLowerCase())}"><span aria-hidden="true">↗</span>${esc(tool.name)}</a>`).join("")}</div></section>`}).join("")}</div><p class="role-external-empty" id="roleExternalEmpty" hidden>没有匹配项，换个关键词试试。</p></section></div>
      <div class="two-col section-gap"><section class="card card-pad"><div class="card-heading"><div><h2>本岗位工作SOP</h2><p>每项任务一键打开与任务匹配的工作工具；产出可复制、下载并留在本地。</p></div><span class="badge">${role.tasks.length} 项关键任务</span></div>${role.tasks.map((task,i)=>{const tool=toolById(ROLE_TASK_TOOLS[id]?.[i]||role.tools[Math.min(i,role.tools.length-1)]);return `<div class="role-task"><span class="task-step">${String(i+1).padStart(2,"0")}</span><span><b>${esc(task)}</b><p>${esc(role.skills[i]||"岗位协作")} · 完成后记录负责人、日期与可核验证据。</p></span><button class="button small" data-tool="${tool.id}">打开${esc(tool.name)} →</button></div>`}).join("")}</section>
      <section class="card card-pad"><div class="role-profile"><h3>岗位说明与协作边界</h3><p>${esc(role.profile)}</p></div><div class="card-heading" style="margin:15px 0 8px"><div><h2>工作质量的衡量方式</h2><p>结合业务目标设定周期、口径和负责数据源。</p></div></div><div class="tag-list">${role.metrics.map(m=>`<span class="tag-pill">${esc(m)}</span>`).join("")}</div></section></div>
      <div class="section-gap"><div class="card-heading"><div><h2>${esc(role.name)} · 可直接使用的工具</h2><p>先展示最常用的 ${primaryTools.length} 个入口；共 ${tools.length} 个相关工具，其他工具按需展开。每个工具先填少量核心项即可生成交付草稿。</p></div></div><div class="tool-grid">${primaryTools.map(toolCard).join("")}</div>${additionalTools.length?`<details class="role-more-tools"><summary>查看其他 ${additionalTools.length} 个相关工具</summary><div class="tool-grid">${additionalTools.map(toolCard).join("")}</div></details>`:""}</div>
      <section class="section-gap card card-pad role-guide-section"><div class="card-heading"><div><span class="eyebrow">ROLE FIELD MANUAL · 可展开按步骤执行</span><h2>${esc(role.name)} · 现场操作手册</h2><p>共 ${ROLE_MANUAL[id].steps.length} 个岗位步骤、${ROLE_MANUAL[id].acceptance.length} 条验收标准；先看摘要，需要落地时再展开。</p></div><span class="badge">${ROLE_MANUAL[id].steps.length} 步</span></div><details class="role-guide"><summary><span>展开岗位日常执行、交付验收与交接要求</span><span>＋</span></summary><div class="role-guide-content"><h3>按顺序执行</h3><ol>${ROLE_MANUAL[id].steps.map(step=>`<li>${esc(step)}</li>`).join("")}</ol><h3>完成前逐项验收</h3><ul>${ROLE_MANUAL[id].acceptance.map(item=>`<li>${esc(item)}</li>`).join("")}</ul><div class="deliverable"><strong>标准交接：</strong>${esc(ROLE_MANUAL[id].handoff)}</div></div></details></section>
      <div class="section-gap card card-pad"><div class="card-heading"><div><h2>跨岗位交接点</h2><p>本岗位的输入和输出要可复核，不能把“已沟通”当作交付。</p></div></div><div class="three-col"><div class="asset-card"><h4>接收前置输入</h4><p>确认商品版本、目标、截止时间、审批边界以及负责决策人；缺信息就先提阻塞项。</p></div><div class="asset-card"><h4>交付必须包含</h4><p>明确版本号、文件/资料位置、结论、证据来源、已知限制和下一位接收人。</p></div><div class="asset-card"><h4>异常时怎么处理</h4><p>停止有风险的传播或花费，保留事实和时间线，按预先约定联系有权限的负责人。</p></div></div></div>`;
    const externalSearch=$("#roleExternalSearch");
    externalSearch.addEventListener("input",()=>{
      const query=externalSearch.value.trim().toLocaleLowerCase();
      let visible=0;
      $$("[data-role-external-item]").forEach(link=>{
        const matches=link.dataset.roleExternalItem.includes(query);
        link.hidden=!matches;
        if(matches)visible++;
      });
      $$(".role-external-category").forEach(group=>{group.hidden=!group.querySelector("[data-role-external-item]:not([hidden])")});
      $("#roleExternalEmpty").hidden=visible>0;
    });
  }
  function renderWorkflow(){
    const active=Math.min(WORKFLOW.length-1,Math.max(0,Number(state.activeWorkflow)||0));
    state.activeWorkflow=active;
    const current=WORKFLOW[active];
    const checked=current.checks.filter((_,i)=>state.tasks[`wf-${active}-${i}`]).length;
    const completedStages=WORKFLOW.filter((_,i)=>stepDone(i)).length;
    const actions=`<button class="button" data-action="print">打印 / 导出PDF</button><button class="button primary" data-tool="brief">先完善项目简报</button>`;
    main.innerHTML=`${header("END-TO-END OPERATING PLAYBOOK","全流程 SOP",`按阶段推进，不必一次读完全部内容。每阶段都提供输入核对、现场执行手册、工具直达、检查点与可保存的交付记录。勾选项是团队自检，不代替正式审批。`,actions)}
      <section class="workflow-overview card"><div class="workflow-overview-copy"><span class="eyebrow">七阶段 · 从立项到复盘</span><h2>现在进行：${esc(current.title)}</h2><p>${esc(current.goal)}</p></div><div class="workflow-overview-progress"><b>${completedStages}<span> / ${WORKFLOW.length}</span></b><small>阶段检查通过</small><div class="progress-track"><span style="width:${updateProgress()}%"></span></div><small>${checked} / ${current.checks.length} 项当前阶段检查点</small></div></section>
      <div class="workflow-layout"><aside class="card workflow-toc" aria-label="七阶段导航"><h3>选择阶段 · 已完成 ${completedStages}/${WORKFLOW.length}</h3>${WORKFLOW.map((s,i)=>{const done=s.checks.filter((_,j)=>state.tasks[`wf-${i}-${j}`]).length;return `<button data-workflow="${i}" class="${i===active?"selected":""}" aria-current="${i===active?"step":"false"}"><span>${stepDone(i)?"✓":String(i+1).padStart(2,"0")}</span><span>${esc(s.title)}</span><small>${done}/${s.checks.length}</small></button>`}).join("")}<p class="source-note" style="padding:7px">整体检查点完成：${updateProgress()}%</p></aside><div class="workflow-stage-panel">${WORKFLOW.map(workflowStep).join("")}<div class="workflow-stage-navigation">${active>0?`<button class="button" data-workflow="${active-1}">← 上一阶段</button>`:`<span class="source-note">从第一阶段开始；有阻塞就先记录责任人和处理日期。</span>`}<button class="button primary" data-workflow="${active<WORKFLOW.length-1?active+1:0}">${active<WORKFLOW.length-1?"保存记录并进入下一阶段 →":"回到第一阶段复核 ↑"}</button></div></div></div>`;
    $$(".workflow-step").forEach(x=>{x.hidden=Number(x.dataset.step)!==active});
  }
  function workflowStep(step,i){
    const linkedTools=workflowTools(i);
    const record=state.stageRecords[i]||{};
    return `<article class="card workflow-step ${i===(state.activeWorkflow||0)?"active-step":""}" id="workflow-step-${i}" data-step="${i}" ${i===(state.activeWorkflow||0)?"":"hidden"}>
      <div class="workflow-step-top"><span class="step-number">${String(i+1).padStart(2,"0")}</span><div><span class="eyebrow">${esc(step.phase)} · ${esc(step.duration)}</span><h2>${esc(step.title)}</h2><p class="step-summary">${esc(step.goal)}</p></div><span class="step-time">${esc(step.owner)}</span></div>
      <div class="step-grid"><div><h3 class="step-subtitle">开始前准备 · 输入资料</h3><ul class="step-list">${step.inputs.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3 class="step-subtitle" style="margin-top:11px">手把手执行顺序</h3><ol class="step-list">${step.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div><aside><div class="step-aside"><div><h4>阶段交付物</h4><p>${esc(step.deliverable)}</p></div><div class="deliverable"><strong>阶段门槛：</strong>${esc(step.gate)}</div></div><div class="inline-notice"><b>常见返工 / 风险：</b>${esc(step.pitfall)}</div></aside></div>
      <details class="field-guide"><summary><span>展开现场执行手册：时间节奏、逐项操作、交接示例</span><span>${FIELD_GUIDE[i].blocks.length} 个微步骤　＋</span></summary><div class="field-guide-body"><div class="field-guide-timeline">${FIELD_GUIDE[i].blocks.map((block,n)=>`<article><span class="guide-index">${String(n+1).padStart(2,"0")}</span><div><h4>${esc(block[0])}</h4><p>${esc(block[1])}</p></div></article>`).join("")}</div><div class="field-guide-bottom"><div><b>可复制的记录范例</b><p>${esc(FIELD_GUIDE[i].example)}</p></div><div><b>交接时当面确认</b><p>${esc(FIELD_GUIDE[i].handoff)}</p></div></div></div></details>
      <div class="step-skills"><span>岗位技能：</span>${ROLE_DATA.filter(r=>step.owner.toLowerCase().includes(r.name.slice(0,2))||linkedTools.some(id=>r.tools.includes(id)||toolById(id)?.roles.includes(r.id))).slice(0,6).map(r=>`<button class="skill-chip" data-role="${r.id}">${esc(r.name)} ↗</button>`).join("")}</div>
      <div class="step-skills"><span>打开工具：</span>${linkedTools.map(id=>{const t=toolById(id);return `<button class="skill-chip" data-tool="${id}">${esc(t.name)} ↗</button>`}).join("")}</div>
      <section class="stage-record"><div class="card-heading"><div><span class="eyebrow">阶段工作底稿 · 自动保存在本机</span><h3>把执行结果交接清楚</h3><p>先填交付版本和负责人；证据、阻塞和补充说明按需记录。此记录不等同正式审批。</p></div><span class="badge gray">${record.updatedAt?`已更新 ${esc(new Date(record.updatedAt).toLocaleDateString("zh-CN"))}`:"尚未记录"}</span></div><form class="stage-record-form" data-stage-form="${i}"><label class="field"><span>交付物版本 / 团队文件位置</span><input name="artifact" value="${esc(record.artifact||"")}" placeholder="例如：BRIEF-v03 / 团队空间中的文件链接"></label><label class="field"><span>负责人 / 接收岗位</span><input name="handoff" value="${esc(record.handoff||"")}" placeholder="例如：商品策略负责人 → 创意策划"></label><details class="advanced-fields stage-record-advanced"><summary><span>补充期限、证据来源与阻塞事项</span><span class="advanced-count">选填　＋</span></summary><div class="tool-form advanced-fields-grid"><label class="field"><span>计划交付日期</span><input type="date" name="due" value="${esc(record.due||"")}"></label><label class="field full"><span>执行摘要 / 来源 / 未决事项</span><textarea name="notes" placeholder="记录实际完成情况、信息来源、样本边界、还缺什么、谁来解决以及最晚日期。">${esc(record.notes||"")}</textarea></label></div></details><div class="form-actions"><button class="button primary" type="submit">生成阶段交接单</button><button class="button" type="button" data-action="copy-stage" data-id="${i}">复制交接单</button><button class="button" type="button" data-action="download-stage" data-id="${i}">下载交接单</button></div></form><pre class="output-panel stage-record-output" id="stage-output-${i}">${esc(record.output||"")}</pre></section>
      <div class="step-check"><h3 class="step-subtitle">本阶段执行自检 <span class="badge gray">${step.checks.length} 项</span></h3><div class="checklist-mini">${step.checks.map((text,j)=>{const key=`wf-${i}-${j}`;return `<label class="checkline"><input type="checkbox" data-task="${key}" ${state.tasks[key]?"checked":""}><span>${esc(text)}</span></label>`}).join("")}</div></div>
      <div class="step-bottom"><span class="source-note">${stepDone(i)?"清单已勾选；仍请负责人核实交付物、证据与阶段门槛。":`阶段检查：${step.checks.filter((_,j)=>state.tasks[`wf-${i}-${j}`]).length} / ${step.checks.length} 项`}</span></div>
    </article>`;
  }
  function makeStageRecord(index,values){
    const stage=WORKFLOW[index];
    const checks=stage.checks.map((text,i)=>`${state.tasks[`wf-${index}-${i}`]?"[完成]":"[待确认]"} ${text}`).join("\n");
    return `${stage.phase}｜阶段交接记录
项目：${state.project.name||"未命名项目"}｜商品SKU：${state.project.sku||"待核对"}
阶段：${stage.title}｜计划用时：${stage.duration}
生成时间：${new Date().toLocaleString("zh-CN")}

【本阶段目标】
${stage.goal}

【执行负责人 / 接收岗位】
${values.handoff||"待指定"}
计划交付日期：${values.due||"待确认"}

【交付物与版本 / 位置】
${values.artifact||"待填写具体版本号、文件名或团队空间位置"}
预期交付范围：${stage.deliverable}

【执行摘要、证据来源与阻塞事项】
${values.notes||"待记录已完成工作、来源、边界及未解决问题。"}

【阶段逐项自检】
${checks}

【阶段验收门槛】
${stage.gate}

【主要返工风险】
${stage.pitfall}

【标准交接说明】
${FIELD_GUIDE[index].handoff}

提示：本记录由本地工作台生成，不构成正式签核；请在团队获准的文档空间完成责任人确认与版本归档。`;
  }
  function toolById(id){return TOOLS.find(t=>t.id===id)}
  function toolCard(tool){
    return `<button class="card tool-card" data-tool="${tool.id}" data-tool-roles="${tool.roles.join(",")}" style="text-align:left"><div class="tool-card-head"><span class="tool-icon">${tool.icon}</span><h3>${esc(tool.name)}</h3></div><p>${esc(tool.desc)}</p><div class="tool-card-footer"><span>${esc(tool.time)} · ${esc(tool.group)}</span><span>打开工具 ↗</span></div></button>`;
  }
  function externalToolCard(tool){
    const roleNames=tool.roles.map(id=>ROLE_DATA.find(role=>role.id===id)?.name).filter(Boolean);
    return `<a class="card tool-card external-tool-card" href="${tool.url}" target="_blank" rel="noopener noreferrer" data-external-tool="true" data-external-roles="${tool.roles.join(",")}" aria-label="在新标签页打开${esc(tool.name)}官网"><div class="tool-card-head"><span class="tool-icon">↗</span><h3>${esc(tool.name)}</h3></div><p>${esc(tool.note)}</p><div class="tool-card-footer"><span>${esc(tool.category)}</span><span>打开官网 ↗</span></div><div class="external-role-tags">${roleNames.map(name=>`<span>${esc(name)}</span>`).join("")}</div></a>`;
  }
  function renderToolbox(){
    const groups=[...new Set(TOOLS.map(t=>t.group))];
    const externalGroups=[...new Set(EXTERNAL_TOOLS.map(t=>t.category))];
    const actions=`<label class="search-control">⌕ <input id="toolSearch" type="search" placeholder="搜索工具 / Skill / 用途…"></label><label class="external-role-select"><span>岗位筛选</span><select id="externalRoleFilter"><option value="">全部岗位工具</option>${ROLE_DATA.map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join("")}</select></label><button class="button" data-action="export-project">导出本地备份</button>`;
    main.innerHTML=`${header("PRODUCTION TOOLKIT · CLICK TO OPEN","岗位工具箱",`共 ${TOOLS.length} 个可直接使用的内置工具，另有 ${EXTERNAL_TOOLS.length} 个外部工作入口。点击卡片直接打开工具或官网；外部服务需要你自行登录并核对权限。`,actions)}
      <div class="inline-notice">安全边界：这个静态网站不会连接广告账户、自动发布内容、访问剪贴板外的数据或把项目资料发给服务端。要使用 Canva、剪辑软件、广告平台等，请自行打开外部服务并确认账号权限和条款。</div>
      ${groups.map(group=>`<section class="section-gap"><div class="card-heading"><div><h2>${esc(group)}</h2><p>${TOOLS.filter(t=>t.group===group).length} 个工作工具</p></div></div><div class="tool-grid">${TOOLS.filter(t=>t.group===group).map(toolCard).join("")}</div></section>`).join("")}
      <section class="section-gap external-tools-section"><div class="card-heading"><div><h2>外部工具与岗位 Skills</h2><p>${EXTERNAL_TOOLS.length} 个可点击官网入口 · 按岗位筛选后只看当前岗位常用资源；这是外链，不代表已集成、已登录或获得组织授权。</p></div><span class="badge gray">新标签页打开</span></div>${externalGroups.map(category=>`<section class="external-tool-group"><div class="external-group-heading"><h3>${esc(category)}</h3><span>${EXTERNAL_TOOLS.filter(t=>t.category===category).length} 个入口</span></div><div class="tool-grid">${EXTERNAL_TOOLS.filter(t=>t.category===category).map(externalToolCard).join("")}</div></section>`).join("")}</section>`;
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
      brief:["project","sku","goal"],"product-card":["product","claim","proof"],"unit-economics":["price","cogs","fulfillment"],"voice-mining":["quote","source"],"audience-map":["person","scene","job"],"objection-map":["objection","answer"],"angle-matrix":["audience","claim","proof"],"hook-lab":["scene","need","product"],"script-builder":["audience","claim","hook"],storyboard:["script","frame"],"shot-list":["script","proof","product"],"shoot-plan":["date","duration","scenes"],"production-call":["date","callTime","contact"],"caption-studio":["spoken"],"safety-review":["copy","category"],"claim-library":["claim","evidence","status"],"landing-audit":["sku","price","inventory"],"utm-builder":["url","campaign","content"],"budget-planner":["total","days","groups"],metrics:["spend","orders","revenue"],"creative-score":["id","score1","score2"],"experiment-board":["hypothesis","primary","control"],retro:["facts","decision","action"]
    };
    const quickKeys=quickFields[tool.id]||tool.quick||[];
    if(tool.fields)fields=tool.fields.map(spec=>spec.type==="select"?select(spec.key,spec.label,spec.options):f(spec.key,spec.label,spec.placeholder,spec.type,{full:spec.type==="textarea"})).join("");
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
      <div class="two-col"><section>${tool.kind==="asset"?toolForm(tool):`<div class="card card-pad"><div class="card-heading"><div><h2>快速开始</h2><p>只填标记「先填」的核心字段即可；其余资料按需展开。</p></div><span class="badge gray">${esc(tool.output)}</span></div>${toolForm(tool)}</div>`}</section><aside><div class="card card-pad"><div class="card-heading"><div><h2>三步即可使用</h2><p>不确定的内容先留空，之后再补。</p></div></div><div class="role-profile"><h3>① 填核心信息</h3><p>只需填写标记「先填」的核心项；更多资料默认收起。</p><h3 style="margin-top:11px">② 生成并人工核对</h3><p>结果是工作草稿。涉及商品事实、预算或合规时，交给对应负责人确认。</p><h3 style="margin-top:11px">③ 复制交接</h3><p>生成后点击“复制结果”或下载，发给下一个岗位；需要长期留存请同时备份项目。</p></div>${tool.steps?`<details class="tool-guide"><summary><span>展开本工具的逐步操作手册</span><span>${tool.steps.length} 步</span></summary><ol>${tool.steps.map(step=>`<li>${esc(step)}</li>`).join("")}</ol><p><b>验收标准：</b>${esc(tool.acceptance)}</p><p><b>边界提醒：</b>${esc(tool.caution)}</p></details>`:""}<div style="margin-top:12px"><div class="card-heading"><div><h2>相关岗位</h2></div></div><div class="skill-chips">${roleLinks.map(r=>`<button class="skill-chip" data-role="${r.id}">${esc(r.name)} ↗</button>`).join("")}</div></div><div class="inline-notice">不连接广告账户、不自动发布；不会替代专业审核。可选资料只在需要时展开。</div></aside></div></div>`;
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
      default:{
        const tool=toolById(id);
        if(tool?.steps){
          const inputs=tool.fields.map(spec=>`${spec.label}：${v[spec.key]||`[待补充：${spec.placeholder||"填写经核实的信息"}]`}`).join("\n");
          const roleNames=tool.roles.map(roleId=>ROLE_DATA.find(role=>role.id===roleId)?.name).filter(Boolean).join(" / ");
          text=`${tool.output}｜执行工作底稿
项目：${p.name||"未命名项目"}｜商品SKU：${p.sku||"待核对"}
工具：${tool.name}｜责任协作岗位：${roleNames||tool.group}
生成时间：${new Date().toLocaleString("zh-CN")}

【本次工作目标】
${tool.desc}

【工作记录 / 交付字段】
${inputs}

【逐步执行方法】
${tool.steps.map((step,i)=>`${String(i+1).padStart(2,"0")}. ${step}`).join("\n")}

【交付前验收】
${tool.acceptance}

【风险与适用边界】
${tool.caution}

【下一步交接】
由${roleNames||tool.group}负责人核对商品版本、证据来源、授权和未决事项；补齐标为“待补充”的字段后，关联最终文件版本与接收人，再移交给下一岗位。当前内容是本机生成的工作底稿，不代表审批、法律结论或平台授权。`;
        }else text="暂无此工具的输出生成器。请保存资料并使用团队模板。";
        break;
      }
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
    if(cmd==="copy-stage"||cmd==="download-stage"){const i=Number(action.dataset.id);const text=state.stageRecords[i]?.output||"";if(!text){toast("先填写交付版本和负责人，再生成阶段交接单。","warning");return}if(cmd==="copy-stage")copyText(text);else download(`阶段${i+1}-${WORKFLOW[i].title}-交接单.txt`,text);return}
    if(cmd==="copy-output"||cmd==="download-output"){const text=$(`#output-${action.dataset.id}`)?.textContent||"";if(!text){toast("先生成工作稿，再复制或下载。","warning");return}if(cmd==="copy-output")copyText(text);else download(`${toolById(action.dataset.id)?.name||"工作稿"}.txt`,text);return}
    if(cmd==="save-form"){const form=$(`[data-tool-form="${action.dataset.id}"]`);if(form){saveToolForm(form);toast("输入已保存在本机")}return}
    if(cmd==="clear-form"){const id=action.dataset.id;if(confirm("清空该工具已保存的输入和输出？")){delete state.forms[id];saveState();go(`tool:${id}`)}return}
    if(cmd==="delete-asset"){const i=Number(action.dataset.index);if(confirm("仅移除此台账索引，不会删除团队存储中的原文件。")){state.assets.splice(i,1);saveState();go("tool:asset-library")}return}
    if(cmd==="delete-experiment"){const i=Number(action.dataset.index);state.experiments.splice(i,1);saveState();go("analytics");return}
    if(cmd==="reset"){if(confirm("确定清空本浏览器中的项目、SOP进度、工具输入和索引？此操作无法撤销。请先导出备份。")){localStorage.removeItem(STORE_KEY);state=defaultState();saveState();go("overview");toast("已清空本地工作区")}return}
  });
  document.addEventListener("submit",e=>{
    const form=e.target;
    if(form.matches("[data-stage-form]")){
      e.preventDefault();const index=Number(form.dataset.stageForm);const values=Object.fromEntries(new FormData(form).entries());const previous=state.stageRecords[index]||{};const record={...previous,...values,updatedAt:new Date().toISOString()};record.output=makeStageRecord(index,record);state.stageRecords[index]=record;saveState();$("#stage-output-"+index).textContent=record.output;toast("阶段交接单已生成并保存在本机");return;
    }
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
  document.addEventListener("input",e=>{
    const form=e.target.closest("[data-stage-form]");if(!form)return;
    const index=Number(form.dataset.stageForm);const previous=state.stageRecords[index]||{};
    state.stageRecords[index]={...previous,...Object.fromEntries(new FormData(form).entries()),updatedAt:new Date().toISOString()};
    saveState();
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
    const search=$("#toolSearch"),roleFilter=$("#externalRoleFilter");
    const apply=()=>{
      const query=(search?.value||"").trim().toLowerCase(),role=roleFilter?.value||"";
      $$(".tool-card").forEach(card=>{
        const textMatches=card.textContent.toLowerCase().includes(query);
        const roleMatches=!role||(card.matches("[data-external-tool]")?card.dataset.externalRoles.split(",").includes(role):card.dataset.toolRoles.split(",").includes(role));
        card.hidden=!textMatches||!roleMatches;
      });
      $$(".external-tool-group").forEach(group=>{group.hidden=!group.querySelector(".tool-card:not([hidden])")});
      const sections=$$(".section-gap").filter(section=>section.querySelector(".tool-grid"));
      sections.forEach(section=>{section.hidden=!section.querySelector(".tool-card:not([hidden])")});
      let empty=$("#toolSearchEmpty");
      if(!empty){empty=document.createElement("div");empty.id="toolSearchEmpty";empty.className="card empty-state";empty.innerHTML="<b>没有找到匹配的工具</b>试试岗位名称、工具用途或切换岗位筛选。";$("#toolSearch").closest(".view-header").after(empty)}
      empty.hidden=sections.some(section=>!section.hidden);
    };
    search?.addEventListener("input",apply);
    roleFilter?.addEventListener("change",apply);
  }
})();
