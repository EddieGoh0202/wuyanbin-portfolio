const projectData={
  'ops-expert': {
    kicker: '10 / AI PRODUCT OPS AGENT',
    title: '舆情哨兵 · AI 运营专家',
    summary: '把产品讲解、培训答疑和操作手册收进一个知识库，做成能开口讲、能按章节和功能点单独提问的运营助手。',
    problem: '产品有七个功能模块，培训时讲师要反复讲同一套内容，学员的问题却散落在各个功能点上；新人很难在一次讲解里定位到「这个按钮具体怎么点」，问一次答一次的成本很高。',
    contribution: '把全功能讲解拆成 36 条结构化知识（覆盖 8 个模块）与 11 篇图文操作手册；定义检索、分章讲解与越界拒答规则；完成知识库、答疑引擎、语音讲解和静态构建脚本的前端实现。',
    solution: '提问 → 模块与关键词加权检索 → 命中则按手册步骤回答并给出知识库跳转 → 未命中则明确说明资料未覆盖，记入待确认清单。讲解支持整篇、按章节、单功能点三种粒度，语音使用浏览器本地合成，页内克隆音色做本地试听。',
    result: '36 条知识 · 11 篇图文手册 · 8 个模块，静态版已部署到 GitHub Pages，可直接在线体验。演示内容基于脱敏后的产品资料。',
    links: [{ label: '直接体验', href: 'https://eddiegoh0202.github.io/ai-ops-expert/' }]
  },
  'japanese-tutor': {
    kicker: '09 / LANGUAGE LEARNING AGENT',
    title: '日语口语练习室',
    summary: '在三种日常情景中开口练习，把每一轮对话变成可以回看的学习材料。',
    problem: '初学者背过常用句，却常在点单、问路或自我介绍时卡在第一句，也难以在对话结束后找回练过的表达。',
    contribution: '设计咖啡店、车站与初次见面的练习流程，完成中日双语对话、表达提示、朗读、浏览器内复盘，以及可配置模型和录音转写的本地版本。',
    solution: '选择场景和难度 → 输入日语或使用受支持的浏览器语音识别 → 查看回复、中文释义与参考表达 → 按语法、口语亮点、今日表现和词汇回看练习。',
    result: '公开版使用项目内置的情景规则，在浏览器生成回复和复盘。复盘保存在当前浏览器。原项目的模型自由对话与服务端转写需要配置后端。',
    links: [
      { label: '直接体验', href: 'portfolio-assets/japanese-tutor/demo/index.html' },
      { label: '查看演示报告', href: 'portfolio-assets/japanese-tutor/report.html' }
    ]
  },
  ludao: {
    kicker: '08 / LUDAO TINGYIN · LEARNING GAME',
    title: '鹭岛听音',
    summary: '一款像素风的厦门闽南话启蒙游戏。带上阿公留下的旧收音机，在街巷里听见闽南话，再把听到的声音收进声音簿。',
    problem: '想学闽南话的玩家常常听得见，却听不懂、开不了口。我把厦门街坊的日常对话做成可探索、可反复听的游戏场景。',
    solution: '走近声源，对准频率，锁定声音后完成听音选义、对话应答或跟读等挑战。游戏包含外妈老厝、八市、中山路、鼓浪屿、曾厝垵和南普陀六个场景，也能体验八市砍价、中山路博饼和闽南文化图文卡。',
    result: '获得 1,000 次浏览、373 个点赞，在公司内部 133 个作品中排名第 5。',
    links: [{ label: '播放游戏视频', media: 'ludaoVideo' }, { label: '查看游戏截图', media: 'ludaoGallery' }]
  },
  scheduler:{"kicker": "07 / BANXIAOZHI · AGENT PRODUCT", "title": "班小智 · 智能排班助手", "summary": "一句话提出门店需求，交付有依据、可校验的每周排班。", "problem": "小型门店需要同时兼顾人数、技能覆盖、员工可用时间、请假、工时与班次偏好；临时请假、新品增员或单班停业又让手工改表反复返工。", "contribution": "从场景和规则拆解出发，设计对话与动态工作区、待确认计划、排班解释和缺口补救，并完成 React / TypeScript 前端、Node Agent 网关、约束求解与回归验证。", "solution": "自然语言 → 结构化工具计划 → 白名单与语义校验 → 管理员确认 → Worker 中求解 → 独立硬规则校验 → 安排说明 / 缺口建议 → PDF 与 CSV。模型负责理解，排班由求解器生成。", "result": "20 名虚构员工的 2026-10-12 示例周生成 64 人次 / 512 小时，本周硬冲突与人数技能缺口为 0；2026-10-13 留档为 74 项自动回归与 14 类真实模型场景最终符合预期（首轮 13/14，超时项重试通过）。静态体验支持本地模板理解、手工调整与导出，模型版由作者安排演示。", "links": [{"label": "直接体验本地规则版", "href": "portfolio-assets/banxiaozhi/demo/index.html"}, {"label": "查看产品界面", "media": "scheduler"}, {"label": "下载排班样例 PDF", "href": "portfolio-assets/banxiaozhi/schedule-sample.pdf", "download": true}]},
  opinion:{kicker:'02 / TEST_02 · AI DRIVER',title:'舆情智能分析与监测 Agent',summary:'基于 React 与 Python 的 AI 主驾工程，用自然语言调度画像、监测方案、事件研判和报告工作区。',problem:'从一句业务需求走到可执行监测，需要连续处理用户画像、检索范围、关键词、研判专家和结果交付；传统页面切换让这条链路被切碎。',contribution:'围绕业务需求组织对话入口与协同工作区，将监测范围编辑、人工确认、事件研判和报告交付串成可追踪的任务流程。',solution:'前端使用 HomeV2、DriverShell 和统一状态模型承接对话；Python Supervisor 编排 16 个 Worker，覆盖画像、意图、风险、监测、事件与报告，并将结构化结果返回对应工作区。',result:'保留真实前端组件，提供监测方案编辑→确认→示例信息→事件研判→示例报告的可交互体验。展示版使用本地样例；真实采集、模型分析与业务写入依赖后端和授权配置。',links:[{label:'体验 test_02 AI 主驾',href:'portfolio-assets/test02/index.html'}]},
  lab:{kicker:'03 / MINI PROGRAM · PRODUCT',title:'实验室设备时空地理围栏管理',summary:'让共享实验室的预约、签到、超时释放和通知真正形成闭环。',problem:'设备使用依赖群聊和纸面登记，预约后不到场、资源冲突与值日遗漏频繁发生，管理员很难实时确认现场状态。',contribution:'梳理预约状态机与异常分支，设计 300 米地理围栏签到、防作弊校验、超时释放和群消息通知流程，并参与小程序界面与素材制作。',solution:'以“预约中—待签到—使用中—已释放”为核心状态，结合微信定位 API 校验到场距离；超时自动释放设备并触发提醒，减少人工追踪。',result:'设备利用率提升 42%，资源冲突下降 95%，值日遗漏降至 0%。',links:[{label:'查看演示视频',href:'portfolio-assets/lab-demo.mp4'}]},
  feedback:{kicker:'04 / WORKFLOW · OPERATIONS',title:'学生会问卷反馈 AI 自动化',summary:'把分散的问卷原话转成一份能推动行动的运营洞察报告。',problem:'问卷回收后，人工整理分类、统计共性问题和撰写总结耗时，反馈难以被快速转成优先级和执行建议。',contribution:'设计从数据清洗到分类、聚类、摘要、洞察和建议的工作流，编写提示词并用真实样本反复校验输出质量。',solution:'问卷输入 → AI 主题分类 → 高频问题聚类 → 代表性原话提炼 → 运营洞察 → 可执行建议，最终自动生成结构化报告。',result:'将 90+ 条反馈压缩成可阅读、可讨论、可分工的洞察材料，支持学生会快速定位体验问题。',links:[{label:'查看工作流图',href:'portfolio-assets/workflow.png'},{label:'打开洞察报告',href:'portfolio-assets/运营洞察报告.pdf'}]},
  writing:{kicker:'05 / CONTENT AGENT · RESEARCH',title:'公众号文章仿写 Agent',summary:'学习结构与论证方式，而不是复制句子，建立有边界的内容生产流程。',problem:'同类舆情文章数量多、结构复杂，单纯模仿措辞容易失去原文逻辑，也可能把未经核实的事实带进成稿。',contribution:'整理 63 篇语料并建立样本索引，抽取体裁、论证骨架与适用场景；设计“选样—学习—检索—写作—质量核查”流程。',solution:'先按类型标签与论证主线选样，再学习段落功能和节奏；写作后必须输出参考资料与事实核查，明确不确定信息与引用边界。',result:'形成一套可复用的内容分析与写作 Agent 工作流，适用于热点评论、声誉风险评析和方法论文章。',links:[{label:'查看样本索引',href:'公众号文章汇总的副本/样本索引.md'}]},
  weekly:{kicker:'06 / PRODUCT TOOL · LOCAL FIRST',title:'360 周报生成助手',summary:'把分散在推推消息里的日报整理为可追踪、可编辑、可交付的周报。',problem:'日报分散在消息和日期里，人工回看、归类和重写耗时，周报结果也难以持续沉淀。',contribution:'设计日报日历、工作日编辑、周报模板、历史记录和本机推推与 WisCode 桥接，让记录、汇总和交付在一个工作台完成。',solution:'推推日报 → 本地编辑 → 周报模板 → 可复制与保存结果；账号登录态和历史数据留在本机浏览器与桥接端。',result:'原项目已提供在线使用入口；推推自动读取和经典模板生成依赖本机桥接与对应授权。',links:[{label:'打开原项目',href:'https://weekly-report-assistant.eai.qihoo.net/'}]},
  mvp:{kicker:'01 / PRODUCT MVP · TRANSFORMATION',title:'产品转型：智能舆情系统 MVP',summary:'围绕“从工具到服务”的产品转型，把能力重新组织成持续交付的智能工作台。',problem:'传统 SaaS 的页面和功能很多，但用户仍要自己理解流程、配置任务和拼接结果；价值没有以业务结果的方式交付。',contribution:'参与转型方向、核心场景优先级、Agent 工作流和动态工作区设计；把监测、事件、风险和报告重新编排成一条任务链。',solution:'以自然语言入口承接任务，用 Supervisor Agent 编排多个 Worker，再将关键证据、判断过程与行动建议呈现在动态工作区。',result:'形成可演示的前端 MVP，支持日均汇聚约 100 条线索、聚合约 30 件事件，为后续智能服务化奠定产品骨架。',links:[{label:'打开产品原型',href:'智能服务版-双视角-Agent Teams的副本.html'}]}
};
Object.assign(projectData.feedback, {
  title: '学生反馈洞察工作流',
  summary: '沿用原工作流的词云、情绪图、问题报告与每周事件总结四条支路，整理为 17 个节点。',
  contribution: '',
  solution: '问卷读取与清洗后，并行生成词云、情绪图和问题报告；公众号材料独立提取校园事件并生成每周总结。四路结果从左向右汇入统一排版与结束节点。',
  result: '展示材料包含 90 条测试反馈、3 篇公众号材料、四分支工作流设计与一份图文示例报告。',
  links: [{ label: '查看工作流', media: 'workflow' }, { label: '阅读示例报告', media: 'report' }]
});
projectData.lab.links = [{ label: '播放演示视频', media: 'video' }];
projectData.writing.result = '以 63 篇参考语料建立结构学习流程，并展示两篇 Agent 生成成稿：公共服务议题评论与科技议题评论。每篇保留正文、写作说明、参考资料与质量核查记录，可直接阅读或下载原稿。';
projectData.writing.links = [
  { label: '阅读成稿 · 迪士尼盲杖争议', href: 'portfolio-assets/writing-results/disney-commentary.html' },
  { label: '阅读成稿 · AGI 叙事与安全', href: 'portfolio-assets/writing-results/ai-commentary.html' },
  { label: '浏览 63 篇参考样本', media: 'samples' }
];
projectData.opinion.links = [{ label: '体验 test_02 AI 主驾', href: 'portfolio-assets/test02/index.html' }];
projectData.mvp.links = [{ label: '打开产品演示原型', href: '智能服务版-双视角-Agent Teams的副本.html?demo=1' }];

const modal = document.querySelector('#project-modal');
const mediaDialog = document.querySelector('#media-dialog');
const mediaContent = document.querySelector('#media-content');
const mediaTools = document.querySelector('#media-tools');
let projectTrigger;
let projectKey;
const lockScroll = () => { document.body.style.overflow = modal.classList.contains('open') || mediaDialog.open ? 'hidden' : ''; };
const make = (tag, className, value) => { const el = document.createElement(tag); if (className) el.className = className; if (value) el.textContent = value; return el; };
const fileLink = (label, url, download = false) => { const link = make('a', 'media-download', label); link.href = url; if (download) link.download = ''; return link; };

const openModal = key => {
  const data = projectData[key]; if (!data) return;
  projectKey = key; projectTrigger = document.activeElement;
  for (const field of ['kicker', 'title', 'summary', 'problem', 'contribution', 'solution', 'result']) {
    const element = document.querySelector(`#modal-${field}`);
    element.textContent = data[field] || '';
    const block = element.closest('.modal-block');
    if (block) block.hidden = !data[field];
  }
  const actions = document.querySelector('#modal-actions'); actions.replaceChildren();
  data.links.forEach(link => {
    if (link.media) { const button = make('button', 'case-media-button', `${link.label} ↗`); button.type = 'button'; button.addEventListener('click', () => openMedia(link.media)); actions.append(button); }
    else actions.append(fileLink(`${link.label} ↗`, link.href, link.download === true));
  });
  modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
  modal.querySelector('.modal-panel').scrollTop = 0;
  ['main', '.site-nav', '.site-footer'].forEach(s => { document.querySelector(s).inert = true; });
  lockScroll(); modal.querySelector('button[data-close]').focus();
};
const closeModal = () => {
  modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
  ['main', '.site-nav', '.site-footer'].forEach(s => { document.querySelector(s).inert = false; });
  lockScroll(); projectTrigger?.focus();
};

const mediaInfo = {
  ludaoVideo: { title: '鹭岛听音 · 玩法演示', note: '约 30 秒 · 游戏实录与闽南话配音', url: 'portfolio-assets/ludao/demo.mp4', poster: 'portfolio-assets/ludao/gulangyu.jpg' },
  ludaoGallery: { title: '鹭岛听音 · 游戏截图', note: '厦门地图、外妈老厝、鼓浪屿与中山路博饼' },
  scheduler: { title: "班小智 · 产品界面与交付", note: "真实产品截图 · 20 名虚构员工 · 示例周 2026-10-12 至 10-18" },
  resume: { title: '吴炎斌 · 个人简历', note: '原版简历 · 可直接阅读或下载 PDF', url: 'portfolio-assets/简历-吴炎斌.pdf' },
  contact: { title: '联系吴炎斌', note: '欢迎交流 AI 产品、Agent 与项目实践。' },
  samples: { title: '公众号文章样本库', note: '63 篇参考语料 · 可搜索并展开原文；语料用于结构研究，不代表本人原创。' },
  video: { title: '实验室智能管家 · 产品演示', note: '原始演示视频 · 约 1 分 41 秒 · 已转换为浏览器兼容的 H.264 格式', url: 'portfolio-assets/lab-demo-h264.mp4' },
  workflow: { title: '学生反馈洞察工作流', note: 'Coze 风格 · 17 个节点 · 4 条分析支路', url: 'portfolio-assets/workflow-v2.svg' },
  original: { title: '原版工作流 · 留档对照', note: '原始 Coze 工作流截图，保留与升级设计的对照。', url: 'portfolio-assets/workflow-v1.png' },
  report: { title: '工作流示例报告', note: '3 页示例报告 · 基于测试素材', url: 'portfolio-assets/运营洞察报告.pdf' }
};

async function openMedia(kind) {
  const info = mediaInfo[kind]; if (!info) return;
  document.querySelector('#media-title').textContent = info.title;
  document.querySelector('#media-note').textContent = info.note;
  mediaContent.replaceChildren(); mediaTools.replaceChildren(); mediaDialog.dataset.kind = kind;
  if (info.url) mediaTools.append(fileLink(kind === 'workflow' ? '下载高清 PNG' : ['report', 'resume'].includes(kind) ? '下载原版 PDF' : '下载文件', kind === 'workflow' ? 'portfolio-assets/workflow.png' : info.url, true));
  const notice = make('p', 'media-error', kind === 'ludaoGallery' ? '部分截图加载失败，请刷新后重试。' : '材料加载失败，请使用上方下载按钮保存后查看。'); notice.hidden = true;
  if (kind === 'scheduler') {
    mediaTools.append(fileLink('打开本地规则体验', 'portfolio-assets/banxiaozhi/demo/index.html'), fileLink('下载排班样例 PDF', 'portfolio-assets/banxiaozhi/schedule-sample.pdf', true));
    for (const [file, title, detail] of [
      ['workspace.jpg', '01 / 排班工作台', '对话、规则与结果同屏；手工调整后再次检查。'],
      ['confirmation.jpg', '02 / 先确认，再修改', '将自然语言展开为明确员工、日期、班次和规则的待确认计划。'],
      ['schedule-report.png', '03 / 可带走的排班表', '每人每天最多一个班，汇总周工时、覆盖情况与安排依据。']
    ]) {
      const figure = make('figure', 'scheduler-gallery-item');
      const image = make('img', 'scheduler-gallery-image'); image.src = `portfolio-assets/banxiaozhi/${file}`; image.alt = title + '：' + detail; image.loading = 'lazy';
      image.addEventListener('error', () => { notice.hidden = false; });
      figure.append(make('h3', '', title), make('p', '', detail), image); mediaContent.append(figure);
    }
    mediaContent.append(make('p', 'media-state', '本地规则体验不调用模型服务；模型版已做独立验收，演示请联系作者。当前仅校验本周配置。'));
  } else if (kind === 'ludaoGallery') {
    const gallery = make('div', 'report-pages');
    for (const [file, caption, alt] of [
      ['map.jpg', '厦门地图', '厦门总地图上标有六个探索地点'],
      ['amah-dialogue.jpg', '外妈老厝 · 阿嬷对话', '红砖老厝中阿嬷的角色立绘与对话框'],
      ['gulangyu.jpg', '鼓浪屿 · 调频收音', '鼓浪屿街道与右下角的调频收音机'],
      ['bobing.jpg', '中山路 · 博饼', '中秋博饼小游戏中的骰子和操作界面']
    ]) {
      const figure = make('figure', 'report-page');
      const image = make('img'); image.src = `portfolio-assets/ludao/${file}`; image.alt = alt; image.loading = 'lazy';
      image.addEventListener('error', () => { notice.hidden = false; });
      figure.append(make('figcaption', '', caption), image); gallery.append(figure);
    }
    mediaContent.append(gallery);
  } else if (kind === 'video' || kind === 'ludaoVideo') {
    const video = make('video', 'case-video'); video.controls = true; video.playsInline = true; video.preload = 'metadata'; video.src = info.url;
    video.setAttribute('aria-label', info.title);
    if (info.poster) video.poster = info.poster;
    video.addEventListener('error', () => { notice.hidden = false; });
    const state = make('p', 'media-state', '正在读取视频…');
    video.addEventListener('loadedmetadata', () => {
      const seconds = Math.round(video.duration);
      const duration = seconds < 60 ? `${seconds} 秒` : `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;
      state.textContent = `视频已就绪 · ${duration} · 点击播放`;
    });
    video.addEventListener('playing', () => { state.textContent = '正在播放'; });
    video.addEventListener('pause', () => { state.textContent = '已暂停'; });
    mediaContent.append(video, state);
  } else if (kind === 'contact') {
    const panel = make('div', 'contact-panel');
    const email = make('input', 'contact-email'); email.value = 'wyb18959209440@163.com'; email.readOnly = true; email.setAttribute('aria-label', '联系邮箱');
    const copy = make('button', 'zoom-button', '复制邮箱'); copy.type = 'button';
    const state = make('p', 'media-state', '也可以选中邮箱地址手动复制。'); state.setAttribute('role', 'status');
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(email.value); state.textContent = '邮箱已复制'; }
      catch {
        email.focus(); email.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch { /* Keep the selected address available for manual copy. */ }
        state.textContent = copied ? '邮箱已复制' : '请按 Ctrl/Cmd+C 复制已选中的邮箱。';
      }
    });
    panel.append(email, copy, fileLink('使用邮件客户端撰写', `mailto:${email.value}`), state);
    mediaContent.append(panel);
  } else if (kind === 'samples') {
    showSamples();
  } else if (kind === 'report' || kind === 'resume') {
    const pages = make('div', 'report-pages');
    const count = kind === 'resume' ? 1 : 3;
    for (let n = 1; n <= count; n++) {
      const figure = make('figure', 'report-page'); const img = new Image();
      img.src = kind === 'resume' ? 'portfolio-assets/resume-page.png' : `portfolio-assets/report-pages/page-${n}.png`;
      img.alt = kind === 'resume' ? '吴炎斌个人简历' : `原版运营洞察报告第 ${n} 页，共 3 页`;
      img.addEventListener('error', () => { notice.hidden = false; });
      figure.append(make('figcaption', '', `第 ${n} / ${count} 页`), img); pages.append(figure);
    }
    mediaContent.append(pages);
  } else {
    const viewport = make('div', 'diagram-viewport'); viewport.tabIndex = 0; viewport.setAttribute('aria-label', '流程图区域，可滚动查看放大后的图像');
    const image = new Image(); image.src = info.url; image.alt = info.title; image.className = 'workflow-full'; image.draggable = false;
    image.addEventListener('error', () => { notice.hidden = false; }); viewport.append(image); mediaContent.append(viewport);
    let scale = 1;
    const label = make('span', 'zoom-label', '适应画布'); label.setAttribute('aria-live', 'polite');
    const applyZoom = () => { image.style.width = `${scale * 100}%`; label.textContent = scale === 1 ? '适应画布' : `${scale.toFixed(1)}×`; };
    [['−', '缩小流程图', () => { scale = Math.max(1, scale - .5); }], ['＋', '放大流程图', () => { scale = Math.min(5, scale + .5); }], ['适应', '适应画布', () => { scale = 1; }]].forEach(([text, title, change]) => {
      const button = make('button', 'zoom-button', text); button.type = 'button'; button.setAttribute('aria-label', title); button.addEventListener('click', () => { change(); applyZoom(); }); mediaTools.append(button);
    });
    mediaTools.append(label);
    if (kind === 'workflow') {
      mediaTools.append(fileLink('下载矢量 SVG', info.url, true));
      const details = make('details', 'node-specs'); details.append(make('summary', '', '查看 17 个节点的输入、输出与设计规则'));
      const nodeList = make('div', 'node-list'); details.append(nodeList); mediaContent.append(details);
      fetch('portfolio-assets/workflow-v2.json').then(r => { if (!r.ok) throw Error(); return r.json(); }).then(data => {
        data.nodes.forEach(n => { const row = make('article', 'node-spec'); row.append(make('h3', '', `${n.id} · ${n.title}`), make('p', '', n.description), make('small', '', `输入：${n.input} → 输出：${n.output}`)); nodeList.append(row); });
      }).catch(() => nodeList.append(make('p', '', '节点说明暂未加载，高清图仍可查看。')));
    }
  }
  mediaContent.append(notice); if (!mediaDialog.open) mediaDialog.showModal(); mediaContent.scrollTop = 0; lockScroll();
}
document.querySelector('[data-media-close]').addEventListener('click', () => mediaDialog.close());
mediaDialog.addEventListener('click', event => { if (event.target === mediaDialog) { const box = mediaDialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) mediaDialog.close(); } });
mediaDialog.addEventListener('close', () => { const video = mediaContent.querySelector('video'); if (video) { video.pause(); video.removeAttribute('src'); video.load(); } lockScroll(); });
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openModal(button.dataset.open)));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', closeModal));
document.querySelectorAll('[data-media]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); openMedia(link.dataset.media); }));
document.querySelectorAll('.project-card').forEach(card => {
  const trigger = card.querySelector('[data-open]');
  const link = make('button', 'project-hit-area'); link.type = 'button';
  link.setAttribute('aria-label', `查看${card.querySelector('h3').textContent}案例`);
  link.addEventListener('click', () => openModal(trigger.dataset.open));
  card.prepend(link);
});
document.addEventListener('keydown', event => {
  if (mediaDialog.open || !modal.classList.contains('open')) return;
  if (event.key === 'Escape') { closeModal(); return; }
  if (event.key === 'Tab') { const items = [...modal.querySelectorAll('button,a[href]')]; const first = items[0], last = items.at(-1); if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } }
});
function applyFilter(category) {
  document.querySelectorAll('.filter').forEach(button => { const selected = button.dataset.filter === category; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
  document.querySelectorAll('.project-card').forEach(card => { const show = category === 'all' || card.dataset.category === category; card.style.display = show ? '' : 'none'; if (show) card.classList.add('in'); });
}
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
document.querySelectorAll('[data-category-link]').forEach(link => link.addEventListener('click', () => applyFilter(link.dataset.categoryLink)));
document.querySelectorAll('a[href="#work"]:not([data-category-link])').forEach(link => link.addEventListener('click', () => applyFilter('all')));
applyFilter('all');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

async function showSamples() {
  const container = make('section', 'sample-library');
  const label = make('label', 'sample-search-label', '搜索文章标题、主题或论证主线');
  const search = make('input', 'sample-search'); search.type = 'search'; search.placeholder = '例如：AI、平台治理、品牌声誉'; label.append(search);
  const count = make('p', 'sample-count', '正在加载样本…'); count.setAttribute('role', 'status');
  const list = make('div', 'sample-list'); container.append(label, count, list); mediaContent.append(container);
  try {
    const response = await fetch('portfolio-assets/writing-samples.json'); if (!response.ok) throw Error();
    const { samples } = await response.json();
    const render = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const selected = samples.filter(item => [item.title, item.topic, item.tags, item.logic, item.section].join(' ').toLocaleLowerCase().includes(query));
      count.textContent = `${selected.length} / ${samples.length} 篇样本`; list.replaceChildren();
      if (!selected.length) list.append(make('p', 'sample-empty', '没有匹配的文章，试试其他关键词。'));
      selected.forEach(item => {
        const entry = make('details', 'sample-entry'); const title = make('summary', '', item.title);
        const body = make('div', 'sample-body');
        body.append(make('p', 'sample-meta', `${item.section} · ${item.genre} · 约 ${item.length} 字`), make('p', 'sample-logic', `论证主线：${item.logic}`), make('p', 'sample-meta', `适用场景：${item.useCase}`));
        const article = make('div', 'sample-article', item.content); body.append(article); entry.append(title, body); list.append(entry);
      });
    };
    search.addEventListener('input', render); render();
  } catch {
    count.textContent = '样本暂未加载成功，可下载原索引查看。';
    list.append(fileLink('下载原始索引', '公众号文章汇总的副本/样本索引.md', true));
  }
}

// Allow generated article pages to return directly to their project case.
const initialProject = new URLSearchParams(location.search).get('project');
if (initialProject && Object.hasOwn(projectData, initialProject)) openModal(initialProject);
