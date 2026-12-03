const lockScreen = document.getElementById("lockScreen");
const homeScreen = document.getElementById("homeScreen");
const appScreen = document.getElementById("appScreen");
const appHost = document.getElementById("appHost");
const passcodeDots = document.getElementById("passcodeDots");
const passcodeError = document.getElementById("passcodeError");
const passcodePanel = document.querySelector(".passcode-panel");
const mediaViewer = document.getElementById("mediaViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");
const statusTime = document.getElementById("statusTime");
const lockTime = document.getElementById("lockTime");
const lockDate = document.getElementById("lockDate");
const phoneScreen = document.getElementById("phoneScreen");

const PASSCODE = "0405";
let enteredPasscode = "";
let passcodeLocked = false;
let currentScreen = "lock";
let lastFocusedElement = null;

const photos = [
  {
    src: "assets/chat-01.jpg",
    title: "2018 · 初识",
    detail: "宿舍、名字与芝士球",
    caption: "聊天记录 1：2018年10月22日 - 2018年11月10日",
  },
  {
    src: "assets/chat-02.jpg",
    title: "2018-2019 · 练习生日常",
    detail: "夜宵、寒假与新年",
    caption: "聊天记录 2：2018年11月30日 - 2019年5月20日",
  },
  {
    src: "assets/chat-03.jpg",
    title: "2019-2021 · 一起成长",
    detail: "同组、生日与出道组",
    caption: "聊天记录 3：2019年8月13日 - 2021年11月23日",
  },
  {
    src: "assets/chat-04.jpg",
    title: "2022-2023 · 一直在身边",
    detail: "安慰、假期与出游",
    caption: "聊天记录 4：2022年6月30日 - 2023年4月4日",
  },
];

const appCatalog = {
  line: { name: "LINE", mark: "LINE", color: "#17c75b", note: "此页面目前仅作展示。" },
  x: { name: "X", mark: "X", color: "#111111", note: "此页面目前仅作展示。" },
  youtube: { name: "YouTube", mark: "YT", color: "#ff2e38", note: "此页面目前仅作展示。" },
  baemin: { name: "外卖民族", mark: "外卖", color: "#30c2c7", note: "此页面目前仅作展示。" },
  naver: { name: "NAVER", mark: "N", color: "#08b964", note: "此页面目前仅作展示。" },
  chrome: { name: "Google Chrome", mark: "C", color: "#5383d7", note: "此页面目前仅作展示。" },
  map: { name: "NAVER地图", mark: "地图", color: "#24ad67", note: "此页面目前仅作展示。" },
  papago: { name: "Papago", mark: "P", color: "#2d6be4", note: "此页面目前仅作展示。" },
  spotify: { name: "Spotify", mark: "S", color: "#20b85a", note: "此页面目前仅作展示。" },
  kakaotalk: { name: "kakaotalk", mark: "K", color: "#2f2f33", note: "此页面目前仅作展示。" },
  duolingo: { name: "多邻国", mark: "D", color: "#58c848", note: "此页面目前仅作展示。" },
  royal: { name: "Royal Match", mark: "RM", color: "#2968c7", note: "此页面目前仅作展示。" },
  cod: { name: "使命召唤手游", mark: "COD", color: "#1b1d21", note: "此页面目前仅作展示。" },
  weather: { name: "天气", mark: "天气", color: "#4a8bd8", note: "此页面目前仅作展示。" },
  calendar: { name: "日历", mark: "日历", color: "#d9534f", note: "此页面目前仅作展示。" },
  notes: { name: "备忘录", mark: "备忘", color: "#c6a94a", note: "此页面目前仅作展示。" },
  clock: { name: "时钟", mark: "时钟", color: "#56646a", note: "此页面目前仅作展示。" },
  safari: { name: "Safari", mark: "Safari", color: "#2d7ed4", note: "此页面目前仅作展示。" },
};

const storyEvents = [
  { type: "date", text: "2018年10月22日 星期一" },
  { type: "system", text: "您已经添加sion_511为朋友，现在可以开始聊天了" },
  { type: "incoming", text: "你好^o^", time: "20:42" },
  { type: "input", replies: ["您好。"] },
  { type: "incoming", text: "我们以后就住在一个宿舍了，请多多关照" },
  { type: "input", replies: ["好的"] },
  { type: "incoming", text: "那个，或许......你叫什么名字呢？我好像还不知道，抱歉……", time: "20:43" },
  { type: "input", replies: ["勇志。", "我叫得能勇志", "我15岁"] },
  { type: "incoming", text: "啊，okok" },
  { type: "input", replies: ["你呢？"] },
  { type: "incoming", text: "嗯？" },
  { type: "input", replies: ["你叫什么？"] },
  { type: "incoming", text: "我叫吴是温！" },
  { type: "incoming", text: "我是从木浦来的" },
  { type: "input", replies: ["木浦？"], time: "20:44" },
  {
    type: "incoming",
    text: "哈哈，勇志你是韩国人，可能不知道这个地方，是海边哦",
  },
  { type: "incoming", text: "有机会去木浦玩吧！" },
  { type: "incoming", text: "那个" },
  { type: "incoming", text: "抱歉" },
  { type: "incoming", text: "我是不是说的太多了？" },
  { type: "input", replies: ["没有", "我很喜欢听你说"] },
  {
    type: "incoming",
    text: "也是呢，跟你差不多大的练习生好像很少",
    time: "20:45",
  },
  { type: "incoming", text: "啊" },
  { type: "incoming", text: "刚刚点的芝士球到了" },
  { type: "incoming", text: "要不要一起吃？" },
  { type: "input", replies: ["嗯！"] },

  { type: "date", text: "2018年11月10日 星期六" },
  { type: "incoming", text: "啊ushi啊！", time: "10:50" },
  { type: "incoming", text: "哥真的好紧张" },
  { type: "incoming", text: "现在紧张到快吐出来了" },
  { type: "input", replies: ["没事的哥", "我相信你", "一定没问题的"] },
  {
    type: "incoming",
    text: "这可是第一次考核做不好的话真的完蛋了",
    time: "10:51",
  },
  { type: "incoming", text: "我不会被送回木浦吧？" },
  { type: "input", replies: ["不会的", "还有我在呢", "我会帮你的"] },
  { type: "incoming", text: "ushi", time: "10:52" },

  { type: "date", text: "2018年11月30日 星期五" },
  {
    type: "incoming",
    text: "ushi啊哥点了芝士球，你夜宵还想吃什么？",
    time: "20:53",
  },
  { type: "input", replies: ["拉面！！！"] },
  { type: "incoming", text: "okok" },
  { type: "incoming", text: "哥来点" },
  { type: "incoming", text: "不过要少吃点拉面啊" },
  { type: "incoming", text: "staff姐姐看到又要骂你了" },
  { type: "input", replies: ["哥不告诉她就好了"], time: "20:54" },

  { type: "date", text: "2019年01月04日 星期五" },
  { type: "incoming", text: "ushi啊...", time: "20:55" },
  { type: "incoming", text: "真的要回日本去吗……" },
  { type: "incoming", text: "那哥怎么办啊" },
  { type: "input", replies: ["要回哦"] },
  { type: "incoming", text: "ㅠㅠㅠㅠ", time: "20:56" },
  { type: "input", replies: ["放寒假了嘛"] },
  { type: "incoming", text: "什么时候回来啊！" },
  { type: "input", replies: ["等开学？"] },
  { type: "incoming", text: "还有那么久ㅠㅠ", time: "20:57" },
  { type: "input", replies: ["哥要好好练习", "等我回来"] },

  { type: "date", text: "2019年01月01日 星期二" },
  { type: "incoming", text: "ushi新年快乐！！！", time: "00:00" },
  { type: "input", replies: ["是温哥，新年快乐"] },
  { type: "incoming", text: "视频吧！给你看木浦的海" },
  { type: "incoming-media", text: "视频", meta: "43:00" },
  { type: "input", replies: ["晚安"], time: "00:01" },

  { type: "date", text: "2019年02月11日 星期一" },
  { type: "incoming", text: "ushi", time: "00:03" },
  { type: "incoming", text: "不知道你什么时候回来" },
  {
    type: "incoming",
    text: "但哥有一个好消息！！哥今天从木浦的学校退学，正式成为练习生了！",
  },
  { type: "incoming", text: "这次一定要做好才行" },
  { type: "outgoing-media", text: "语音通话", meta: "53:17" },

  { type: "date", text: "2019年05月20日 星期一" },
  {
    type: "incoming",
    text: "ushi！为了庆祝你回韩国，今晚在练习室派对哦",
    time: "00:04",
  },
  { type: "incoming", text: "大家可都在等你哦，不要又找借口不来！" },
  { type: "input", replies: ["知道了ㅋㅋ哥已经说了好多遍了", "你们到底要玩什么呀"] },
  { type: "incoming", text: "你来了就知道了" },
  { type: "incoming", text: "ㅋㅋㅋ" },
  { type: "incoming", text: "怎么样？？" },
  {
    type: "input",
    replies: ["哥没告诉我是庆祝身高超过166派对ㅠㅠ", "拉面", "最棒"],
  },
  { type: "incoming", text: "ㅋㅋㅋ", time: "00:06" },
  { type: "incoming", text: "好可爱" },

  { type: "date", text: "2019年08月13日 星期二" },
  { type: "incoming", text: "勇志！刚刚跳的太帅了", time: "02:37" },
  { type: "incoming", text: "dream前辈的歌果然好适合你" },
  { type: "input", replies: ["ㅋㅋㅋ", "哥也很棒！", "我们现在在同一组了"] },
  { type: "incoming", text: "我们以后一起练习吧，ushi啊", time: "02:38" },
  { type: "input", replies: ["嗯！"] },

  { type: "date", text: "2020年06月27日 星期六" },
  { type: "incoming", text: "ushi啊", time: "02:39" },
  { type: "incoming", text: "一会吃什么？？" },
  { type: "incoming", text: "练完舞简直要死了" },
  { type: "incoming", text: "ㅠㅠ" },
  { type: "input", replies: ["炒年糕！"], time: "02:40" },
  { type: "incoming", text: "又？" },
  { type: "incoming", text: "我们已经连续吃了一周炒年糕了呢？" },
  { type: "input", replies: ["很好吃嘛", "是温哥～吃炒年糕吧～"] },
  { type: "incoming", text: "ㅋㅋㅋ" },
  { type: "incoming", text: "又在撒娇呢" },
  { type: "incoming", text: "问问灿荣他们去不去？" },
  { type: "input", replies: ["他说不想吃"], time: "02:41" },
  { type: "incoming", text: "okok" },
  { type: "incoming", text: "出发！" },
  { type: "input", replies: ["出发！"] },

  { type: "date", text: "2021年05月11日 星期二" },
  { type: "input", replies: ["哥", "成年快乐"], time: "00:00" },
  { type: "incoming", text: "ㅋㅋㅋ" },
  { type: "incoming", text: "谢谢ushi" },
  { type: "incoming", text: "今年也是第一个祝哥生日快乐的哦？" },
  { type: "input", replies: ["我们一定会出道的"], time: "00:01" },
  { type: "incoming", text: "会的" },
  { type: "incoming", text: "我们" },

  { type: "date", text: "2021年11月23日 星期二" },
  { type: "incoming", text: "ushi啊听说了吗？？", time: "12:22" },
  { type: "incoming", text: "你是最受欢迎练习生呢？" },
  { type: "incoming", text: "我们勇志长大了啊" },
  { type: "incoming", text: "越来越帅了" },
  { type: "incoming", text: "明明让哥哥帮忙点芝士球就还在昨天呢ㅠㅠ" },
  { type: "input", replies: ["哥", "你又笑话我", "你明明也上榜了"] },
  { type: "incoming", text: "ㅋㅋㅋ", time: "12:23" },
  { type: "incoming", text: "不过他们说这个会是下一个出道组呢？" },
  { type: "incoming", text: "你我，还有灿荣，昭熙和元彬" },
  { type: "input", replies: ["不知道", "只要和哥一起就好"] },
  { type: "incoming", text: "ㅋㅋㅋ", time: "12:24" },

  { type: "date", text: "2022年06月30日 星期四" },
  { type: "input", replies: ["哥......"], time: "12:24" },
  { type: "incoming", text: "嗯？" },
  { type: "incoming", text: "我们勇志" },
  { type: "incoming", text: "难过了吗" },
  { type: "incoming", text: "没关系的" },
  { type: "incoming", text: "还会有下一个出道组的，相信哥" },
  { type: "input", replies: ["骗人", "哥自己明明也很难过，还安慰我", "你明明也躲起来哭过了"] },
  { type: "incoming", text: "没关系的", time: "12:25" },
  { type: "incoming", text: "至少我们还在彼此身边" },
  { type: "incoming", text: "对吧？" },
  { type: "input", replies: ["我会一直陪着你的"], time: "12:26" },

  { type: "date", text: "2023年04月17日 星期一" },
  { type: "input", replies: ["这次放假", "哥去哪里"], time: "12:27" },
  { type: "incoming", text: "嗯？" },
  { type: "incoming", text: "我吗？我要回木浦" },
  { type: "input", replies: ["哥一个人吗"] },
  { type: "incoming", text: "啊，和元彬一起，他说也想去看看呢ㅋㅋ", time: "12:28" },
  { type: "input", replies: ["那我呢"] },
  { type: "incoming", text: "嗯？" },
  { type: "incoming", text: "撤回了什么" },
  { type: "input", replies: ["没什么", "哥早点回来"] },

  { type: "date", text: "2023年04月04日 星期二" },
  { type: "incoming", text: "勇志～", time: "12:29" },
  { type: "incoming", text: "今天陪哥出去玩怎么样" },
  { type: "input", replies: ["今天吗"] },
  { type: "incoming", text: "对啊" },
  { type: "incoming", text: "怎么了吗" },
  { type: "incoming", text: "哥有想买的衣服！需要勇志帮忙参考" },
  { type: "end" },
];

const chatState = {
  started: false,
  index: 0,
  items: [],
  waiting: false,
  currentReplies: [],
  done: false,
  sending: false,
};

function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("zh-CN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  });
  const dateText = now.toLocaleDateString("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "long",
  });
  statusTime.textContent = time;
  lockTime.textContent = time;
  lockDate.textContent = dateText;
}

function showScreen(name) {
  currentScreen = name;
  lockScreen.hidden = name !== "lock";
  homeScreen.hidden = name !== "home";
  appScreen.hidden = name !== "app";
  phoneScreen.dataset.screen = name;
  if (name === "lock") {
    lockScreen.classList.add("is-active");
  } else {
    lockScreen.classList.remove("is-active");
  }
  if (name !== "app") {
    appHost.innerHTML = "";
  }
}

function updatePasscodeDots() {
  const dots = passcodeDots.querySelectorAll("span");
  dots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < enteredPasscode.length);
  });
  passcodeDots.setAttribute("aria-label", `已输入 ${enteredPasscode.length} 位`);
}

function checkPasscode() {
  if (passcodeLocked) return;
  if (enteredPasscode === PASSCODE) {
    passcodeError.textContent = "密码正确";
    passcodeLocked = true;
    window.setTimeout(() => {
      showScreen("home");
      passcodeError.textContent = "";
      enteredPasscode = "";
      updatePasscodeDots();
      passcodeLocked = false;
    }, 220);
    return;
  }

  passcodeLocked = true;
  passcodeError.textContent = "密码错误，请重新输入";
  passcodePanel.classList.remove("shake");
  void passcodePanel.offsetWidth;
  passcodePanel.classList.add("shake");
  window.setTimeout(() => {
    enteredPasscode = "";
    updatePasscodeDots();
    passcodeError.textContent = "";
    passcodeLocked = false;
  }, 700);
}

document.getElementById("keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || passcodeLocked) return;
  if (button.dataset.action === "delete") {
    enteredPasscode = enteredPasscode.slice(0, -1);
    passcodeError.textContent = "";
    updatePasscodeDots();
    return;
  }
  const key = button.dataset.key;
  if (!key || enteredPasscode.length >= 4) return;
  enteredPasscode += key;
  updatePasscodeDots();
  if (enteredPasscode.length === 4) {
    window.setTimeout(checkPasscode, 130);
  }
});

document.addEventListener("keydown", (event) => {
  if (currentScreen === "lock" && !mediaViewer.hidden) return;
  if (currentScreen !== "lock" || passcodeLocked) return;
  if (/^\d$/.test(event.key) && enteredPasscode.length < 4) {
    enteredPasscode += event.key;
    updatePasscodeDots();
    if (enteredPasscode.length === 4) window.setTimeout(checkPasscode, 130);
  }
  if (event.key === "Backspace") {
    enteredPasscode = enteredPasscode.slice(0, -1);
    updatePasscodeDots();
  }
});

function homeIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M12 2.8 2.8 10v10.2h6.1v-6.3h6.2v6.3h6.1V10L12 2.8Zm7.2 15.4h-2.1v-6.3H6.9v6.3H4.8V10.8L12 5.2l7.2 5.6v7.4Z"/></svg>';
}

function backIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="m14.7 4.3 1.4 1.4L9.8 12l6.3 6.3-1.4 1.4L7 12l7.7-7.7Z"/></svg>';
}

function peopleIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M8.2 11.6a4.1 4.1 0 1 0 0-8.2 4.1 4.1 0 0 0 0 8.2Zm7.5.2a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2ZM1.5 21v-2.6c0-3 3-5.4 6.7-5.4s6.7 2.4 6.7 5.4V21H1.5Zm14 0v-2.6a5.4 5.4 0 0 0-1.7-4 6.1 6.1 0 0 1 3.1-.8c3.1 0 5.7 2.1 5.7 4.8V21h-7.1Z"/></svg>';
}

function chatTabIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v10h4.4L10 16.3V15h10V5H4Z"/></svg>';
}

function socialTabIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm0 2a7.5 7.5 0 0 1 7.4 6.3c-2.1.7-4.7 1.2-7.4 1.2s-5.3-.5-7.4-1.2A7.5 7.5 0 0 1 12 4.5Zm-7.3 8.7c2.3.7 4.7 1.1 7.3 1.1s5-.4 7.3-1.1a7.5 7.5 0 0 1-14.6 0Zm7.3 5.3c-3.3 0-6.2-2.1-7.2-5.1-1.9-1.1-3.2-2.5-3.8-4.1.3-2.7 1.8-5 4-6.3 3.2-.7 6.5-.6 9.6.1 2.2 1.3 3.6 3.5 4 6.2-.6 1.6-1.9 3-3.8 4.1-1 3-3.9 5.1-7.2 5.1Z"/></svg>';
}

function moreTabIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M5 9.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Zm7 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Z"/></svg>';
}

function topbar(title, options = {}) {
  const action = options.homeAction === false ? "" : '<button class="icon-button" type="button" data-action="home" aria-label="返回主页">' + homeIconSvg() + "</button>";
  const right = options.right || "";
  return `<div class="topbar ${options.className || ""}">
    ${action}
    <h1>${escapeHTML(title)}</h1>
    ${right}
  </div>`;
}

function renderKakaoList() {
  appHost.innerHTML = `<div class="app-page kakao-page">
    <div class="kakao-topbar">
      <button class="icon-button" type="button" data-action="home" aria-label="返回主页">${homeIconSvg()}</button>
      <h1>KakaoTalk</h1>
      <button class="kakao-tool" type="button" aria-label="搜索">${peopleIconSvg()}</button>
      <button class="kakao-tool" type="button" aria-label="更多">${moreTabIconSvg()}</button>
    </div>
    <div class="scroll-body">
      <button class="friend-row list-row" type="button" data-action="open-chat">
        <img class="avatar" src="assets/avatar-wu.jpg" alt="吴是温头像">
        <span class="friend-row-copy">
          <strong>是温哥哥 <span>最新</span></strong>
          <p>哥有想买的衣服！需要勇志帮忙参考</p>
        </span>
      </button>
    </div>
    <nav class="kakao-tabs" aria-label="KakaoTalk 导航">
      <button class="kakao-tab" type="button">${peopleIconSvg()}朋友</button>
      <button class="kakao-tab is-active" type="button">${chatTabIconSvg()}聊天</button>
      <button class="kakao-tab" type="button">${socialTabIconSvg()}发现</button>
      <button class="kakao-tab" type="button">${moreTabIconSvg()}更多</button>
    </nav>
  </div>`;
}

function chatDateItem(text) {
  return { kind: "date", text };
}

function chatBubbleItem(side, text, options = {}) {
  return {
    kind: "bubble",
    side,
    text,
    time: options.time || "",
  };
}

function chatMediaItem(side, text, meta) {
  return { kind: "media", side, text, meta };
}

function addStoryItem(item) {
  chatState.items.push(item);
}

function advanceChat() {
  chatState.sending = false;
  while (chatState.index < storyEvents.length) {
    const event = storyEvents[chatState.index];

    if (event.type === "date") {
      addStoryItem(chatDateItem(event.text));
      chatState.index += 1;
      continue;
    }

    if (event.type === "system") {
      addStoryItem({ kind: "system", text: event.text });
      chatState.index += 1;
      continue;
    }

    if (event.type === "incoming") {
      addStoryItem(chatBubbleItem("wu", event.text, event));
      chatState.index += 1;
      continue;
    }

    if (event.type === "incoming-media") {
      addStoryItem(chatMediaItem("wu", event.text, event.meta));
      chatState.index += 1;
      continue;
    }

    if (event.type === "outgoing-media") {
      addStoryItem(chatMediaItem("user", event.text, event.meta));
      chatState.index += 1;
      continue;
    }

    if (event.type === "input") {
      chatState.waiting = true;
      chatState.currentReplies = event.replies || [];
      break;
    }

    if (event.type === "end") {
      chatState.done = true;
      chatState.waiting = false;
      addStoryItem({ kind: "end", text: "记录已到结尾" });
      chatState.index += 1;
      break;
    }

    chatState.index += 1;
  }
  paintChat();
}

function paintChat() {
  const scroll = document.querySelector(".chat-scroll");
  if (!scroll) return;
  scroll.innerHTML = "";

  chatState.items.forEach((item) => {
    scroll.appendChild(renderChatItem(item));
  });

  const composer = document.querySelector(".chat-composer");
  const quick = document.querySelector(".quick-reply");
  const hint = document.querySelector(".chat-hint");
  const input = document.querySelector(".chat-input");
  const send = document.querySelector(".chat-send");

  if (chatState.waiting) {
    if (composer) composer.hidden = false;
    if (quick && chatState.currentReplies.length) {
      quick.hidden = false;
      quick.textContent = "按原文回复：" + chatState.currentReplies.join(" / ");
    }
    if (hint) hint.hidden = false;
    if (input) {
      input.disabled = false;
      input.placeholder = "输入你的回复";
    }
    if (send) send.disabled = false;
  } else {
    if (quick) quick.hidden = true;
    if (hint) hint.hidden = true;
    if (input) {
      input.disabled = true;
      input.placeholder = chatState.done ? "记录已到结尾" : "对方正在输入";
    }
    if (send) send.disabled = true;
  }

  window.requestAnimationFrame(() => {
    scroll.scrollTop = scroll.scrollHeight;
  });
}

function renderChatItem(item) {
  if (item.kind === "date") {
    const node = document.createElement("div");
    node.className = "chat-date";
    node.textContent = item.text;
    return node;
  }

  if (item.kind === "system") {
    const node = document.createElement("div");
    node.className = "chat-system";
    node.textContent = item.text;
    return node;
  }

  if (item.kind === "end") {
    const node = document.createElement("div");
    node.className = "chat-end";
    node.textContent = item.text;
    return node;
  }

  if (item.kind === "media") {
    const row = document.createElement("div");
    row.className = "message-row" + (item.side === "user" ? " is-user" : "");

    if (item.side === "wu") {
      const avatar = document.createElement("img");
      avatar.className = "message-avatar";
      avatar.src = "assets/avatar-wu.jpg";
      avatar.alt = "";
      row.appendChild(avatar);
    }

    const stack = document.createElement("div");
    stack.className = "message-stack";
    if (item.side === "wu") {
      const name = document.createElement("p");
      name.className = "message-name";
      name.textContent = "是温哥哥";
      stack.appendChild(name);
    }
    const media = document.createElement("div");
    media.className = "message-media";
    media.innerHTML = `<strong>${escapeHTML(item.text)}</strong><span>${escapeHTML(item.meta)}</span>`;
    stack.appendChild(media);
    row.appendChild(stack);
    return row;
  }

  const row = document.createElement("div");
  row.className = "message-row" + (item.side === "user" ? " is-user" : "");

  if (item.side === "wu") {
    const avatar = document.createElement("img");
    avatar.className = "message-avatar";
    avatar.src = "assets/avatar-wu.jpg";
    avatar.alt = "";
    row.appendChild(avatar);
  }

  const stack = document.createElement("div");
  stack.className = "message-stack";

  if (item.side === "wu") {
    const name = document.createElement("p");
    name.className = "message-name";
    name.textContent = "是温哥哥";
    stack.appendChild(name);
  }

  const bubble = document.createElement("p");
  bubble.className = "message-bubble";
  bubble.textContent = item.text;
  stack.appendChild(bubble);

  if (item.time) {
    const meta = document.createElement("div");
    meta.className = "message-meta";
    meta.textContent = item.time;
    stack.appendChild(meta);
  }
  row.appendChild(stack);
  return row;
}

function renderKakaoChat() {
  appHost.innerHTML = `<div class="app-page chat-page">
    <div class="topbar chat-topbar">
      <button class="icon-button" type="button" data-action="kakao-list" aria-label="返回聊天列表">${backIconSvg()}</button>
      <h1>是温哥哥</h1>
      <button class="icon-button" type="button" data-action="photos" aria-label="查看聊天截图">
        <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4V4Zm2 2v12h12V6H6Zm1.5 10 3.2-4.2 2.6 3.1 1.8-2.2 1.9 3.3h-9.5Z"/></svg>
      </button>
    </div>
    <div class="scroll-body chat-scroll" aria-live="polite"></div>
    <div class="chat-composer">
      <p class="chat-hint">可自由输入；发送后按聊天记录继续</p>
      <button class="quick-reply" type="button" data-action="quick-reply" hidden></button>
      <div class="composer-row">
        <input class="chat-input" type="text" maxlength="120" autocomplete="off" placeholder="输入你的回复" aria-label="聊天回复">
        <button class="chat-send" type="button" data-action="send-chat">发送</button>
      </div>
    </div>
  </div>`;

  const input = appHost.querySelector(".chat-input");
  const send = appHost.querySelector(".chat-send");
  const quick = appHost.querySelector(".quick-reply");

  const sendCurrent = (useRecordedReplies) => {
    if (!chatState.waiting || chatState.sending) return;
    const text = input.value.trim();
    if (!useRecordedReplies && !text) return;
    const replies = useRecordedReplies
      ? chatState.currentReplies
      : [text];
    replies.forEach((reply) => addStoryItem(chatBubbleItem("user", reply)));
    input.value = "";
    chatState.waiting = false;
    chatState.currentReplies = [];
    chatState.sending = true;
    chatState.index += 1;
    paintChat();

    const scroll = appHost.querySelector(".chat-scroll");
    const typing = document.createElement("div");
    typing.className = "typing";
    typing.textContent = "对方正在输入...";
    scroll.appendChild(typing);
    scroll.scrollTop = scroll.scrollHeight;

    window.setTimeout(() => {
      const existingTyping = appHost.querySelector(".typing");
      if (existingTyping) existingTyping.remove();
      advanceChat();
    }, 620);
  };

  send.addEventListener("click", () => sendCurrent(false));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendCurrent(false);
    }
  });
  quick.addEventListener("click", () => sendCurrent(true));

  if (!chatState.started) {
    chatState.started = true;
    advanceChat();
  } else {
    paintChat();
  }
}

function renderPhotos() {
  appHost.innerHTML = `<div class="app-page gallery-page">
    <div class="topbar gallery-head">
      <button class="icon-button" type="button" data-action="home" aria-label="返回主页">${homeIconSvg()}</button>
      <div>
        <h1>相册</h1>
        <p>聊天记录存档</p>
      </div>
      <span style="width:34px"></span>
    </div>
    <div class="scroll-body">
      <section class="gallery-section">
        <div class="gallery-section-head"><strong>我的相册</strong><span>4 张</span></div>
        <div class="gallery-grid">
          ${photos.map((photo, index) => `
            <button class="photo-card" type="button" data-action="view-photo" data-photo-index="${index}">
              <img src="${photo.src}" alt="${escapeHTML(photo.title)}聊天截图">
              <strong>${escapeHTML(photo.title)}</strong>
              <span>${escapeHTML(photo.detail)}</span>
            </button>
          `).join("")}
        </div>
      </section>
      <div class="gallery-promo">
        <strong>点击图片可放大</strong>
        <p>查看器保留原图比例，不裁切边缘。当前相册仅收录你上传的第 5 至第 8 张聊天截图。</p>
      </div>
    </div>
  </div>`;
}

function renderInstagram() {
  appHost.innerHTML = `<div class="app-page instagram-page">
    <div class="instagram-topbar">
      <button class="icon-button" type="button" data-action="home" aria-label="返回主页">${homeIconSvg()}</button>
      <h1>Instagram</h1>
      <button class="icon-button" type="button" data-action="photos" aria-label="打开相册">
        <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4V4Zm2 2v12h12V6H6Zm1.5 10 3.2-4.2 2.6 3.1 1.8-2.2 1.9 3.3h-9.5Z"/></svg>
      </button>
    </div>
    <div class="scroll-body instagram-body">
      <section class="instagram-profile">
        <div class="profile-mark" aria-label="得能勇志头像占位字">DY</div>
        <div class="instagram-stats">
          <div><strong>4</strong><span>帖子</span></div>
          <div><strong>178</strong><span>关注者</span></div>
          <div><strong>2</strong><span>正在关注</span></div>
        </div>
      </section>
      <section class="instagram-bio">
        <strong>yusionlove</strong>
        <p>得能勇志 · 练习生<br>和是温哥一起的日子</p>
      </section>
      <section class="instagram-highlights" aria-label="精选">
        <div class="highlight"><span>初</span>初遇</div>
        <div class="highlight"><span>练</span>练习</div>
        <div class="highlight"><span>生</span>生日</div>
        <div class="highlight"><span>海</span>木浦</div>
        <div class="highlight"><span>录</span>记录</div>
      </section>
      <div class="instagram-tabs"><button class="instagram-tab" type="button">帖子</button><button class="instagram-tab" type="button" style="border-bottom-color:transparent;color:#777">标签</button></div>
      <div class="instagram-grid">
        ${photos.map((photo, index) => `
          <button type="button" data-action="view-photo" data-photo-index="${index}" aria-label="查看${escapeHTML(photo.title)}">
            <img src="${photo.src}" alt="${escapeHTML(photo.title)}">
          </button>
        `).join("")}
      </div>
      <p class="instagram-note">仅展示上传的聊天记录素材</p>
    </div>
  </div>`;
}

function phoneHandsetSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M7.4 3.2a2.2 2.2 0 0 1 3 .5l1.7 2.2a2.2 2.2 0 0 1-.2 2.9l-1 .9c.9 1.7 2.3 3.1 4 4l.9-1a2.2 2.2 0 0 1 2.9-.2l2.2 1.7a2.2 2.2 0 0 1 .5 3l-1.1 1.5a4 4 0 0 1-4.3 1.5C10.8 18.5 5.5 13.2 3.8 8a4 4 0 0 1 1.5-4.3l1.5-1.1.6.6Z"/></svg>';
}

function hangupSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M12 7.5c-3.1 0-6.1.8-8.8 2.5a2.5 2.5 0 0 0-1 2.8l.5 1.6 6.4-1.1.2-2.1c1.8-.5 3.6-.5 5.4 0l.2 2.1 6.4 1.1.5-1.6a2.5 2.5 0 0 0-1-2.8A16.2 16.2 0 0 0 12 7.5Z"/></svg>';
}

function answerSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M7.4 3.2a2.2 2.2 0 0 1 3 .5l1.7 2.2a2.2 2.2 0 0 1-.2 2.9l-1 .9c.9 1.7 2.3 3.1 4 4l.9-1a2.2 2.2 0 0 1 2.9-.2l2.2 1.7a2.2 2.2 0 0 1 .5 3l-1.1 1.5a4 4 0 0 1-4.3 1.5C10.8 18.5 5.5 13.2 3.8 8a4 4 0 0 1 1.5-4.3l1.5-1.1.6.6Z"/></svg>';
}

function renderIncomingCall() {
  appHost.innerHTML = `<div class="call-screen">
    <div class="call-person">
      <img class="avatar" src="assets/avatar-wu.jpg" alt="吴是温头像">
      <h1>吴是温</h1>
      <p>来电</p>
    </div>
    <div class="call-actions">
      <button class="call-action" type="button" data-action="reject-call">
        <span>${hangupSvg()}</span>拒绝
      </button>
      <button class="call-action answer" type="button" data-action="accept-call">
        <span>${answerSvg()}</span>接听
      </button>
    </div>
  </div>`;
}

function renderRejectedCall() {
  appHost.innerHTML = `<div class="rejected-view">
    <div class="rejected-card">
      <img class="avatar" src="assets/avatar-wu.jpg" alt="吴是温头像">
      <h1>已拒绝来电</h1>
      <p>吴是温 · 来电</p>
      <button class="text-button" type="button" data-action="home">返回主页</button>
    </div>
  </div>`;
}

function renderAcceptedCall() {
  appHost.innerHTML = `<div class="call-screen is-video">
    <video class="call-video" id="callVideo" playsinline preload="auto" aria-label="吴是温的来电视频">
      <source src="assets/call.mp4" type="video/mp4">
    </video>
    <div class="call-video-shade"></div>
    <div class="call-missing">
      <img class="avatar" src="assets/avatar-wu.jpg" alt="吴是温头像">
      <strong>视频素材尚未提供</strong>
      <p>已接通。这里会播放你指定的 MP4，播放结束后自动返回主页。当前没有可播放的视频文件，因此不展示替代素材。</p>
    </div>
    <div class="call-person">
      <p>吴是温 · 通话中</p>
    </div>
    <div class="call-actions">
      <button class="call-action end" type="button" data-action="end-call">
        <span>${hangupSvg()}</span>结束通话
      </button>
    </div>
  </div>`;

  const video = document.getElementById("callVideo");
  const missing = appHost.querySelector(".call-missing");
  let callFinished = false;

  const finishCall = () => {
    if (callFinished) return;
    callFinished = true;
    video.pause();
    video.removeAttribute("src");
    video.load();
    showScreen("home");
  };

  video.addEventListener("loadeddata", () => {
    missing.hidden = true;
    video.play().catch(() => {
      missing.hidden = false;
      missing.querySelector("strong").textContent = "视频需要点击播放";
    });
  });
  video.addEventListener("ended", finishCall);
  video.addEventListener("error", () => {
    missing.hidden = false;
  });
  video.load();

  appHost.querySelector('[data-action="end-call"]').addEventListener("click", finishCall, { once: true });
}

function renderDisplayApp(key) {
  const app = appCatalog[key] || {
    name: "应用",
    mark: "APP",
    color: "#153e4f",
    note: "此页面目前仅作展示。",
  };
  appHost.innerHTML = `<div class="app-page display-app">
    ${topbar(app.name)}
    <div class="display-body">
      <div class="display-icon" style="background:${app.color}">${escapeHTML(app.mark)}</div>
      <h1>${escapeHTML(app.name)}</h1>
      <p>${escapeHTML(app.note)}</p>
    </div>
  </div>`;
}

function openApp(key) {
  showScreen("app");
  if (key === "kakao") {
    renderKakaoList();
  } else if (key === "instagram") {
    renderInstagram();
  } else if (key === "photos") {
    renderPhotos();
  } else if (key === "phone") {
    renderIncomingCall();
  } else {
    renderDisplayApp(key);
  }
}

document.querySelectorAll("[data-app]").forEach((button) => {
  button.addEventListener("click", () => openApp(button.dataset.app));
});

function openViewer(index) {
  const photo = photos[index];
  if (!photo) return;
  lastFocusedElement = document.activeElement;
  viewerImage.src = photo.src;
  viewerImage.alt = photo.title + "聊天截图";
  viewerCaption.textContent = photo.caption;
  mediaViewer.hidden = false;
  document.getElementById("viewerClose").focus();
}

function closeViewer() {
  mediaViewer.hidden = true;
  viewerImage.src = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;
  const action = actionTarget.dataset.action;

  if (action === "home") {
    showScreen("home");
  } else if (action === "kakao-list") {
    renderKakaoList();
  } else if (action === "open-chat") {
    renderKakaoChat();
  } else if (action === "photos") {
    renderPhotos();
  } else if (action === "view-photo") {
    openViewer(Number(actionTarget.dataset.photoIndex));
  } else if (action === "reject-call") {
    renderRejectedCall();
  } else if (action === "accept-call") {
    renderAcceptedCall();
  }
});

document.getElementById("viewerClose").addEventListener("click", closeViewer);
mediaViewer.addEventListener("click", (event) => {
  if (event.target === mediaViewer) closeViewer();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mediaViewer.hidden) closeViewer();
});

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

updateClock();
window.setInterval(updateClock, 10000);
updatePasscodeDots();
showScreen("lock");
