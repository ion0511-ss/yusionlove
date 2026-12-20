const lockScreen = document.getElementById("lockScreen");
const homeScreen = document.getElementById("homeScreen");
const appScreen = document.getElementById("appScreen");
const appHost = document.getElementById("appHost");
const passcodeDots = document.getElementById("passcodeDots");
const passcodeError = document.getElementById("passcodeError");
const passcodePanel = document.querySelector(".passcode-panel");
const mediaViewer = document.getElementById("mediaViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerVideo = document.getElementById("viewerVideo");
const viewerCaption = document.getElementById("viewerCaption");
const statusTime = document.getElementById("statusTime");
const lockTime = document.getElementById("lockTime");
const phoneScreen = document.getElementById("phoneScreen");
const phoneFrame = document.querySelector(".phone");
const lockHomeView = document.getElementById("lockHomeView");
const passcodeView = document.getElementById("passcodeView");
const homePager = document.getElementById("homePager");
const homePageDots = document.getElementById("homePageDots");

const PASSCODE = "0405";
let enteredPasscode = "";
let passcodeLocked = false;
let passcodeVisible = false;
let currentScreen = "lock";
let lastFocusedElement = null;
let viewerObjectUrl = null;

function embeddedImage(key, fallbackPath) {
  return window.YUSION_EMBEDDED_ASSETS?.[key] || fallbackPath;
}

const personalPhotoSources = [
  "assets/photos/photo-01.jpg",
  "assets/photos/photo-02.jpg",
  "assets/photos/photo-03.jpg",
  "assets/photos/photo-04.jpg",
  "assets/photos/photo-05.jpg",
  "assets/photos/photo-06.jpg",
  "assets/photos/photo-07.jpg",
  "assets/photos/photo-08.jpg",
  "assets/photos/photo-09.jpg",
  "assets/photos/photo-10.jpg",
  "assets/photos/photo-11.jpg",
  "assets/photos/photo-12.jpg",
  "assets/photos/photo-13.jpg",
  "assets/photos/photo-14.jpg",
  "assets/photos/photo-15.jpg",
  "assets/photos/photo-16.jpg",
  "assets/photos/photo-17.jpg",
  "assets/photos/photo-18.jpg",
  "assets/photos/photo-19.jpg",
  "assets/photos/photo-20.jpg",
  "assets/photos/photo-21.jpg",
  "assets/photos/photo-22.jpg",
  "assets/photos/photo-23.jpg",
  "assets/photos/photo-24.jpg",
];

const personalPhotos = personalPhotoSources.map((src, index) => ({
  src,
  thumb: src.replace("/photos/", "/photos/thumbs/"),
  title: `照片 ${String(index + 1).padStart(2, "0")}`,
  detail: "用户上传照片",
  caption: `照片 ${String(index + 1).padStart(2, "0")}`,
}));

const photos = [...personalPhotos];

const hiddenPhotoSources = Array.from({ length: 11 }, (_, index) => `assets/photos-hidden/hidden-${String(index + 1).padStart(2, "0")}.jpg`);
const hiddenPhotos = [
  ...hiddenPhotoSources.map((src, index) => ({
    src,
    thumb: embeddedImage(`hiddenPhoto${String(index + 1).padStart(2, "0")}`, src.replace("/photos-hidden/", "/photos-hidden/thumbs/")),
    title: `禁止偷看 ${String(index + 1).padStart(2, "0")}`,
    detail: "禁止偷看照片集",
    caption: `禁止偷看 ${String(index + 1).padStart(2, "0")}`,
  })),
  {
    src: "assets/photos-hidden/hidden-12.jpg",
    thumb: embeddedImage("hiddenPhoto12", "assets/photos-hidden/thumbs/hidden-12.jpg"),
    title: "禁止偷看 12",
    detail: "禁止偷看照片集",
    caption: "禁止偷看 12",
  },
  {
    src: "assets/photos-hidden/hidden-video.mp4",
    thumb: embeddedImage("hiddenVideoThumb", "assets/photos-hidden/hidden-video-thumb.jpg"),
    title: "禁止偷看视频",
    detail: "禁止偷看照片集",
    caption: "禁止偷看视频",
    type: "video",
  },
];
const photoCollections = {
  main: { name: "全部照片", photos },
  hidden: { name: "禁止偷看", photos: hiddenPhotos },
};
let activePhotoCollection = "main";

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
  messages: { name: "短信", mark: "短信", color: "#57c66c", note: "此页面目前仅作展示。" },
  music: { name: "音乐", mark: "音乐", color: "#ef476f", note: "此页面目前仅作展示。" },
};

const kakaoAds = [
  {
    id: "baemin",
    name: "外卖民族",
    mark: "外",
    icon: "assets/ad-baemin.jpg",
    color: "#31bdc6",
    time: "下午 12:43",
    unread: 3,
    read: false,
    preview: "想吃BHC人气芝士球？酥脆外壳裹着绵密芝士，一口拉丝。外卖民族专属优惠券限时发放，下单直接使用，宅家轻松吃到韩式人气小食。",
    content: "想吃BHC人气芝士球？酥脆外壳裹着绵密芝士，一口拉丝。外卖民族专属优惠券限时发放，下单直接使用，宅家轻松吃到韩式人气小食。",
  },
  {
    id: "cod",
    name: "使命召唤",
    mark: "COD",
    icon: "assets/ad-cod.jpg",
    color: "#17191d",
    time: "上午 11:03",
    unread: 1,
    read: false,
    preview: "使命召唤限时福利开启！专属礼包免费领取，包含武器配件、头像框、对局物资，新老玩家都能参与，抓紧时间领取，驰骋战场。",
    content: "使命召唤限时福利开启！专属礼包免费领取，包含武器配件、头像框、对局物资，新老玩家都能参与，抓紧时间领取，驰骋战场。",
  },
  {
    id: "duolingo",
    name: "多邻国",
    mark: "D",
    icon: "assets/ad-duolingo.jpg",
    color: "#58c848",
    time: "上午 9:10",
    unread: 2,
    read: false,
    preview: "今天的多邻国打卡还没完成吗？短短几分钟，轻松完成课程，守住你的连胜记录，每天一点点，外语能力稳步提升。",
    content: "今天的多邻国打卡还没完成吗？短短几分钟，轻松完成课程，守住你的连胜记录，每天一点点，外语能力稳步提升。",
  },
];

const otherChats = [
  {
    id: "anton",
    name: "anton",
    preview: "^o^",
    time: "22:28",
    messages: [
      { type: "date", text: "2023年03月15日 星期三" },
      { side: "them", text: "你在练习室吗？", time: "22:26" },
      { side: "me", text: "在", time: "22:26" },
      { side: "them", text: "都有谁在", time: "22:26" },
      { side: "me", text: "还有是温哥", time: "22:26" },
      { side: "them", text: "okay", time: "22:26" },
      { side: "them", text: "我现在过来", time: "22:26" },
      { type: "date", text: "2023年09月04日 星期一" },
      { side: "me", text: "恭喜出道", time: "22:27" },
      { side: "them", text: "thank u", time: "22:27" },
      { type: "date", text: "2024年02月21日 星期三" },
      { side: "them", text: "舞台太棒了！", time: "22:28" },
      { side: "them", text: "恭喜你出道", time: "22:28" },
      { side: "them", text: "congratulations～", time: "22:28" },
      { side: "me", text: "谢谢", time: "22:28" },
      { side: "me", text: "^o^", time: "22:28" },
    ],
  },
  {
    id: "wonbin",
    name: "元彬哥",
    preview: "我就问问",
    time: "22:31",
    messages: [
      { type: "date", text: "2024年03月09日 星期六" },
      { side: "me", text: "哥和是温哥一起回去木浦吗", time: "22:30" },
      { side: "them", text: "嗯？", time: "22:30" },
      { side: "them", text: "是啊", time: "22:30" },
      { side: "me", text: "住在是温哥家吗", time: "22:30" },
      { side: "them", text: "嗯？？", time: "22:30" },
      { side: "them", text: "不是啊", time: "22:30" },
      { side: "them", text: "白天一起玩过之后去见了是温的父母", time: "22:30" },
      { side: "them", text: "还得赶晚上的ktx回蔚山呢", time: "22:30" },
      { side: "me", text: "啊", time: "22:31" },
      { side: "me", text: "这样啊", time: "22:31" },
      { side: "them", text: "怎么了吗yushi", time: "22:31" },
      { side: "me", text: "没事", time: "22:31" },
      { side: "me", text: "我就问问", time: "22:31" },
    ],
  },
  {
    id: "jaehee",
    name: "栽禧",
    preview: "不知道。",
    time: "22:33",
    messages: [
      { type: "date", text: "2024年08月19日 星期一" },
      { side: "me", text: "明天一起去练习室", time: "22:33" },
      { side: "them", text: "诶？", time: "22:33" },
      { side: "them", text: "哥不和是温哥一起去吗", time: "22:33" },
      { side: "me", text: "我为什么一定得跟他一起去。", time: "22:33" },
      { side: "them", text: "啊不是", time: "22:33" },
      { side: "them", text: "因为你们俩总是一起吗ㅋㅋ", time: "22:33" },
      { side: "them", text: "不过是温哥明天是要带辽去练舞吗", time: "22:33" },
      { side: "me", text: "不知道。", time: "22:33" },
    ],
  },
  {
    id: "yuk",
    name: "陸",
    preview: "我什么都没干",
    time: "22:36",
    messages: [
      { type: "date", text: "2024年07月12日 星期五" },
      { side: "me", text: "新项链挺好看的", time: "22:35" },
      { side: "them", text: "你也觉得吧？？", time: "22:35" },
      { side: "them", text: "是温哥帮忙挑的", time: "22:35" },
      { side: "them", text: "哥人太好了ㅠㅠ", time: "22:35" },
      { side: "me", text: "是啊", time: "22:35" },
      { side: "me", text: "哈哈", time: "22:35" },
      { type: "date", text: "2024年11月19日 星期二" },
      { side: "them", text: "不过", time: "22:35" },
      { side: "them", text: "勇志你最近和是温哥吵架了吗", time: "22:35" },
      { side: "me", text: "嗯？", time: "22:36" },
      { side: "them", text: "感觉你们俩最近怪怪的", time: "22:36" },
      { side: "me", text: "问吴是温", time: "22:36" },
      { side: "me", text: "我什么都没干", time: "22:36" },
    ],
  },
  {
    id: "saku",
    name: "saku",
    preview: "？？？",
    time: "22:39",
    messages: [
      { type: "date", text: "2024年09月18日 星期三" },
      { side: "me", text: "你干嘛去", time: "22:37" },
      { side: "them", text: "是温哥给我点饭啊", time: "22:37" },
      { side: "them", text: "我吃饭去", time: "22:37" },
      { side: "them", text: "好饿好饿", time: "22:37" },
      { side: "me", text: "不行", time: "22:37" },
      { side: "me", text: "再打一局", time: "22:37" },
      { side: "them", text: "?", time: "22:37" },
      { side: "them", text: "可是我饿了", time: "22:37" },
      { side: "me", text: "你不饿", time: "22:37" },
      { side: "them", text: "我饿", time: "22:37" },
      { side: "me", text: "你干嘛老让吴是温帮你点饭", time: "22:38" },
      { side: "them", text: "我未成年啊大哥", time: "22:38" },
      { side: "them", text: "不然你给我点", time: "22:38" },
      { side: "me", text: "可以", time: "22:38" },
      { side: "them", text: "？？", time: "22:38" },
      { side: "them", text: "那还有辽的", time: "22:38" },
      { side: "me", text: "可以。", time: "22:38" },
      { side: "me", text: "你别去找吴是温了", time: "22:38" },
      { side: "me", text: "他最近挺累的", time: "22:38" },
      { side: "them", text: "干嘛", time: "22:38" },
      { side: "them", text: "不知道的以为你暗恋他", time: "22:38" },
      { side: "me", text: "我就是暗恋他", time: "22:39" },
      { side: "them", text: "？？？", time: "22:39" },
    ],
  },
  {
    id: "ryo",
    name: "ryo",
    preview: "okok",
    time: "22:40",
    messages: [
      { type: "date", text: "2024年06月13日 星期四" },
      { side: "them", text: "哥", time: "22:39" },
      { side: "them", text: "你跟是温哥那个", time: "22:39" },
      { side: "them", text: "帅炸了的那个", time: "22:39" },
      { side: "me", text: "Afrolex?", time: "22:40" },
      { side: "them", text: "对对！！", time: "22:40" },
      { side: "them", text: "我太喜欢那个了", time: "22:40" },
      { side: "them", text: "什么时候教我跳！！", time: "22:40" },
      { side: "me", text: "最近？ㅋㅋㅋ", time: "22:40" },
      { side: "me", text: "明天吧", time: "22:40" },
      { side: "them", text: "okok", time: "22:40" },
    ],
  },
];

const notesByYear = {
  2018: [
    "今天也练习了。吃了泡菜汤。",
    "今天见到了很漂亮的人。是新来的练习生吗？长得真好看。",
    "眼睛怎么那么圆圆的呢？",
    "想认识他。我该怎么做呢？",
    "分到一起住了，练习回来看到他在宿舍，拿papago翻译器让他帮我点芝士球吃了。好蠢的办法，我明明韩语挺不错的，还是用了翻译器，直接说的话，感觉有点害羞。但我成功了。",
    "他好像完全不会跳舞呢？但学的很认真。和他一起进公司的哥哥，好像叫元彬？他们俩总是在一起。他不愿意和我一起玩吗？是因为我太小了，还是因为是外国人呢？",
    "我想和他一起玩。",
    "拉面太好吃了，最近每天都在宿舍煮。怎么会有这么好吃的东西呢，难道我上辈子是韩国人。",
    "晚上煮被是温哥看见的话，就会装作很苦恼的过来抱住我揉我的脑袋，一边说着ushi总这么吃可怎么办，一边偷偷吃我的面。",
    "寒假了，今天是回日本的日子，有点舍不得。",
    "是温哥总是有好多话想跟我说，叽叽喳喳的，像爸爸妈妈和toiro他们一样，家里吵闹的时候我会躲进厕所，那样很舒服。是温哥吵闹的时候我却总是很开心，很期待手机每天响个不停，这是为什么呢。",
    "妈妈发现我总是在用韩国的聊天软件，跟她讲了是温哥的事，她看起来很感动，抱着我说u酱终于在韩国交到了好朋友，我要窒息了。",
    "新年快乐。好想快点回到是温哥身边。",
  ],
  2019: [
    "回韩国了。不出意外的话，今年会长期在韩国。",
    "是温哥一见到我就说我长高了很多，现在同年龄的人中我是最高的了。不过我的终极目标是超过是温哥。（千万不能让他知道）",
    "Nct前辈们的歌曲太帅了，每个分队的舞台都好喜欢，如果出道的话，一定要成为前辈那样了不起的人。其实私下里总是听老师们和练习生们说是温哥长得就像nct，好像确实是这样。不知道为什么想到这里我总会脸红，是温哥越来越帅了。",
    "表演了dream前辈的boom，被夸奖了。和是温哥分到同一组练习了，我没在做梦吧。",
  ],
  2020: [
    "今天午餐：炒年糕 晚餐：加了鱼饼泡菜的炒年糕。",
    "午餐：炒年糕  晚餐：拉面和炒年糕",
    "晚餐：火鸡面和炒年糕",
    "是温哥说再吃这个要吐出来了。",
    "是温哥吃饭的样子很可爱，看起来很笨（这个也不能让他知道），如果不要总是主动邀请别人一起吃就更好了。",
    "和哥哥们一起做showcase，只有我们没有老师，我是dancebreak的center。能做好吗？真的可以吗？",
    "我做到了。本来紧张的快死了，上台前是温哥抱了我，所以不紧张了。他总是这样，我什么也没说，但是他却什么都知道。",
  ],
  2021: [
    "今天哥成年了。staff姐姐说是温现在也是哥哥了，大家都很高兴的鼓掌。才不是呢。他一开始明明只是我的哥哥。",
    "大家都要练习，说了说就各自去忙了，那天练习到很晚，偷偷给哥哥买了蛋糕，这么重要的日子，当然还是要庆祝。哥看起来很感动，许愿的时候眼睛红红的，还是很漂亮。祝贺你成年，吴是温。",
    "最受欢迎练习生？那是什么东西？谁准他们也喜欢是温哥的。一直在哥身边，以后也要一起出道的人是我才对。",
    "年纪小的孩子们因为挨训哭了，压力太大，舞跳的不好，总是会来找是温哥。他们很可爱吗？我小时候在哥看来也是那样吗？",
  ],
  2022: [
    "公司出了很多事情，我们不太清楚，原定的出道组却一直在推迟。没什么心情写日记，每天像机器人一样训练。如果不能出道，我们的这么多年算什么呢。",
    "我问哥我们还能出道吗，哥说会的，让我相信他。骗子，自己也害怕到不行吧。",
    "练不好一个动作把自己搞得浑身伤，rap歌词一遍又一边的记，哥为什么一直惩罚自己，却让我放心。明年我就十八岁了，别再把我当孩子了，吴是温，我可以和你一起面对的。",
  ],
  2023: [
    "有消息说终于要确定出道组，是温哥总算放下心了一点。假期说要跟元彬哥一起回木浦去呢。哈。哈。那我呢。再也不想和吴是温讲话。",
    "睡不着。想到隔壁房间的床上没有人就睡不着。吴是温现在在干什么呢？和元彬哥一起躺着吗？肯定还没睡吧。好吧，其实我是有一点想他。不是一点。",
    "这是正常的吗？做这种梦，是正常的吗？这种梦的主角是从小一起长大的哥哥，是正常的吗？醒来之后有点绝望，我怎么可以对是温做这种事。我该怎么面对他呢？",
    "十九岁。好陌生。我现在也是成年人了。一直在练习生存战的双人舞，其实压力很大，想着真的能做好c位吗，没有想到哥会给我过生日。透过蜡烛看到哥圆圆的眼睛里好像有泪水，原来除了妈妈，还有一个人会为我的长大掉眼泪。那个时候的哥哥和梦里的哥哥突然重叠了。好漂亮。接吻是什么感觉呢。",
    "他们，就不能别缠着是温哥吗。什么也不会的家伙们。看不出来哥很累了吗。吴是温这个笨蛋，依靠我也是可以的啊。别总拿我当需要被照顾的人。",
    "最近太忙了，连写日记的时间也没有。出道战结束了，我们真的要出道了。很兴奋，没忍住哭了，也有点不安，我对吴是温的感情，还能忍到什么时候呢。",
  ],
  2024: [
    "出道了。和哥一起听了很多遍新歌。",
    "在网上看到有人说了不好的话。难道做我自己也是错的吗？我不知道。遇到不知道的事我会去找吴是温，可是他说带saku在练习室练舞。那我怎么办呢。",
    "他不是我一个人的哥哥，作为一个团队，这是我早晚要习惯的事。可是如果我喜欢他，这对我来说，好像有点太困难了。",
    "他在躲我。为什么呢？为什么躲开肢体接触，也不再聊很多话。吴是温太可恶了。我连偷偷喜欢你也不行吗。",
    "吵架了。对哥说了重话。我不喜欢他不在意自己的身体，不喜欢他那副对谁都嘻嘻哈哈的样子，明明是担心，却被说是任性，决定再也不要和吴是温说话了，所以横滨拍vlog一直和saku走在一起。反正吴是温根本不在乎我在不在旁边吧。",
    "他来找我了，来跟我道歉。吴是温，太坏了。明明你也不能忍受我们生疏的样子，明明你也不能忍受我和别人亲近，却总是要这样对我。胆小鬼，贪心鬼，直面我的心意吧，如果不想失去我，就好好回应我。",
  ],
};

const papagoRecords = [
  {
    id: "greeting",
    japanese: "みなさん、こんにちは。デビュー戦、一緒に頑張りましょう！",
    korean: "여러분, 안녕하세요. 데뷔전, 함께 힘내요!",
    chinese: "你们好，出道战一起加油吧！",
  },
  {
    id: "order",
    japanese: "おばさん、トッポギ ひとつと スンデ ひとつ おねがいします",
    korean: "아줌마, 떡볶이 하나와 순대, 하나 부탁드립니다",
    chinese: "姨母，我们要一份炒年糕和一份血肠，谢谢。",
  },
  {
    id: "name",
    japanese: "オシオン",
    korean: "오시온",
    chinese: "吴是温。",
  },
  {
    id: "practice",
    japanese: "お兄ちゃん、いっしょにれんしゅうしない？",
    korean: "오빠, 같이 연습하지 않을래?",
    chinese: "哥，要一起练习吗？",
  },
  {
    id: "cheeseball",
    japanese: "お兄ちゃん、チーズボール頼んでくれる？",
    korean: "오빠, 치즈볼 시켜줄래?",
    chinese: "哥，可以帮我点芝士球吗？",
  },
  {
    id: "exo",
    japanese: "EXOの先輩方が大好きです。",
    korean: "EXO 선배님들을 정말 좋아합니다.",
    chinese: "我很喜欢EXO前辈们。",
  },
  {
    id: "practice-room",
    japanese: "すみません、練習室はどこですか？",
    korean: "실례합니다, 연습실이 어디인가요?",
    chinese: "请问练习室怎么走？",
  },
  {
    id: "introduction",
    japanese: "はい、わたしは とくのう ゆうし です。ダンスがすきです。",
    korean: "네, 나는 토쿠노우 유시입니다. 춤을 좋아합니다.",
    chinese: "你好，我是得能勇志，我喜欢跳舞。",
  },
];

let papagoDrawerOpen = false;
let papagoTargetLanguage = "ko";
let papagoView = "home";
let papagoCurrentRecord = null;

const lineChats = [
  {
    id: "mom",
    name: "妈妈",
    preview: "恭喜你，勇志。",
    messages: [
      { type: "date", text: "2018年5月" },
      { from: "me", text: "妈妈，到达韩国了" },
      { from: "them", text: "到了吗？？有人接你吗？" },
      { from: "me", text: "嗯，回到宿舍了。" },
      { from: "them", text: "那就好......已经开始想念勇志了\n好好训练哦？" },
      { from: "me", text: "嗯！我也会想你的。" },
      { type: "date", text: "2018年11月" },
      { from: "me", text: "妈妈，这次寄来的红薯干和零食可以多一份吗？" },
      { from: "them", text: "诶？当然可以了！要分给朋友们吗？" },
      { from: "me", text: "嗯！认识了很好的哥哥，他很喜欢吃甜食。" },
      { from: "them", text: "太好了！要和朋友好好相处哦。" },
      { type: "date", text: "2019年6月" },
      { from: "them", text: "勇志，最近怎么样？" },
      { from: "me", text: "很好。每天都在练习。" },
      { from: "them", text: "是温呢？" },
      { from: "me", text: "每天都在一起，他也很好。" },
      { type: "date", text: "2020年8月" },
      { from: "them", text: "toiro和yuru打了疫苗，正闷闷不乐呢。" },
      { from: "me", text: "哈哈，是吗" },
      { from: "them", text: "它们都很想你，我和爸爸也是。顺便说一句，志生也是，不过他可不好意思承认。" },
      { from: "me", text: "我也想你们。" },
      { type: "date", text: "2021年5月" },
      { from: "them", text: "【视频通话】" },
      { from: "them", text: "帮我和是温说生日快乐，妈妈会再寄红薯干来的。" },
      { from: "me", text: "哥说谢谢你，哈哈。" },
      { from: "them", text: "妈妈才要谢谢是温，一直这么照顾你。" },
      { type: "date", text: "2023年4月" },
      { from: "them", text: "生日快乐！一转眼勇志也成年了" },
      { type: "date", text: "2023年9月" },
      { from: "them", text: "勇志，妈妈和爸爸，弟弟一起看了你们的出道节目，你和是温太棒了！真为你们骄傲。" },
      { from: "me", text: "谢谢妈妈。" },
      { type: "date", text: "2024年2月" },
      { from: "me", text: "妈妈，我出道了。" },
      { from: "them", text: "恭喜你，勇志。" },
    ],
  },
  {
    id: "dad",
    name: "爸爸",
    preview: "不过，是温哥或许有点忙。",
    messages: [
      { type: "date", text: "2018年12月" },
      { from: "them", text: "勇志，是今晚的飞机到日本对吧？" },
      { from: "me", text: "是" },
      { from: "them", text: "爸爸回来机场接你，带着狗狗们" },
      { from: "me", text: "OK" },
      { type: "date", text: "2021年4月" },
      { from: "them", text: "勇志，生日快乐" },
      { from: "me", text: "谢谢爸爸" },
      { from: "them", text: "家人一直都支持你" },
      { type: "date", text: "2024年12月" },
      { from: "them", text: "勇志，听说巡演会回来东京呢？" },
      { from: "me", text: "是的" },
      { from: "them", text: "要回家吗？爸爸来接你？是温要来做客吗？" },
      { from: "me", text: "好。不过是温哥或许有点忙。" },
    ],
  },
  {
    id: "shisei",
    name: "志生",
    preview: "恭喜出道",
    messages: [
      { type: "date", text: "2022年2月" },
      { from: "me", text: "生日快乐" },
      { from: "them", text: "谢谢哥哥" },
      { from: "me", text: "妈妈说你很想我呢？" },
      { from: "them", text: "我才没有。" },
      { from: "them", text: "Toiro想你了。" },
      { type: "date", text: "2023年8月" },
      { from: "them", text: "哥哥，我今天踢了足球赛，我赢了。" },
      { from: "me", text: "恭喜\n回来一起踢足球吧？" },
      { from: "them", text: "好啊，和很照顾你的那位哥哥一起。" },
      { type: "date", text: "2024年2月" },
      { from: "them", text: "恭喜出道" },
      { from: "me", text: "谢谢~" },
    ],
  },
];

const instagramPosts = [
  {
    id: "ig-01",
    images: ["assets/instagram/post-01.jpg"],
    caption: "又要约会了",
    alt: "夜晚街边的合照",
  },
  {
    id: "ig-02",
    images: [
      "assets/instagram/post-02-1.jpg",
      "assets/instagram/post-02-2.jpg",
      "assets/instagram/post-02-3.jpg",
    ],
    caption: "我和哥哥",
    alt: "我和哥哥的合照",
  },
  {
    id: "ig-03",
    images: ["assets/instagram/post-03.jpg"],
    caption: "通话中……",
    alt: "视频通话截图",
  },
  {
    id: "ig-04",
    images: ["assets/instagram/post-04.jpg"],
    caption: "为出道准备染发中ㅋㅋㅋ",
    alt: "染发准备中的照片",
  },
  {
    id: "ig-05",
    images: ["assets/instagram/post-05.jpg"],
    caption: "哥哥拍的",
    alt: "哥哥拍的自拍",
  },
  {
    id: "ig-06",
    images: ["assets/instagram/post-06.jpg"],
    caption: "来到了韩国，有点紧张",
    alt: "机场照片",
  },
];

const instagramLikedPosts = new Set();
let instagramCurrentPost = "ig-01";
let instagramCurrentImage = 0;
let instagramActiveAccount = "self";
let instagramPostOrigin = "profile";

const instagramFollowing = [
  { name: "Sion_____5", handle: "oceanoh511", avatar: "assets/instagram/sion-avatar.jpg" },
  { name: "陸", handle: "", avatar: "assets/instagram/friend-yuk.jpg" },
  { name: "Ryoyroy", handle: "", avatar: "assets/instagram/friend-ryoyroy.jpg" },
  { name: "Dykim", handle: "", avatar: "assets/instagram/friend-dykim.jpg" },
  { name: "Sakufujinnagaya", handle: "", avatar: "assets/instagram/friend-sakufujin.jpg" },
];

const sionInstagramPosts = [
  {
    id: "sion-01",
    image: "assets/instagram/sion-post-01.jpg",
    caption: "别再玩游戏了ushi呀……哥好无聊",
    alt: "床边自拍",
  },
  {
    id: "sion-02",
    image: "assets/instagram/sion-post-02.jpg",
    caption: "这个拍的正好",
    alt: "牵手照片",
  },
  {
    id: "sion-03",
    image: "assets/instagram/sion-post-03.jpg",
    caption: "拍的很好吧？",
    alt: "双人拼贴照片",
  },
  {
    id: "sion-04",
    image: "assets/instagram/sion-post-04.jpg",
    caption: "表白，我收到了哦",
    alt: "视频通话截图",
  },
  {
    id: "sion-05",
    image: "assets/instagram/sion-post-05.jpg",
    caption: "第一次约会！ushi怎么这么可爱！！！",
    alt: "咖啡厅照片",
  },
  {
    id: "sion-06",
    image: "assets/instagram/sion-post-06.jpg",
    caption: "",
    alt: "相机界面的自拍",
  },
];

const instagramGridPosts = [...instagramPosts].reverse();
const sionInstagramGridPosts = [...sionInstagramPosts].reverse();

const instagramCommentThreads = {
  "ig-01": [
    {
      user: "Sion_____5",
      text: "什么啊，ushi那时候这么小？Kkk好可爱",
      replies: [
        { user: "Yuuuuuuushi", text: "哥...怎么翻到这个了" },
        { user: "Sakufujinnagaya", text: "您到底在害羞啥" },
      ],
    },
  ],
  "ig-02": [
    {
      user: "Ryoyroy",
      text: "像猴子",
      replies: [
        { user: "Sion_____5", text: "小猴子，好可爱啊哈哈哈" },
        { user: "Ryoyroy", text: "？" },
      ],
    },
    {
      user: "Sion_____5",
      text: "哥有同款照片哦kkkkk",
      replies: [{ user: "Yuuuuuuushi", text: "哥的照片是我拍的！" }],
    },
    { user: "陸", text: "能赶紧回来练舞吗。", replies: [] },
  ],
  "ig-03": [
    {
      user: "Yuuuuuuushi",
      text: "最近太累了......好好休息吧是温",
      replies: [{ user: "Sakufujinnagaya", text: "你不叫哥，我举报你" }],
    },
  ],
  "ig-04": [
    {
      user: "Sion_____5",
      text: "晚安",
      replies: [
        { user: "Yuuuuuuushi", text: "哥把我弄得一团糟现在却要说晚安吗" },
        { user: "Dykim", text: "舍友其实你直接去找他我没意见。" },
      ],
    },
  ],
  "ig-05": [
    { user: "Ryoyroy", text: "好稚嫩", replies: [] },
    { user: "陸", text: "现在这两个人是谁", replies: [] },
  ],
  "ig-06": [
    { user: "Sakufujinnagaya", text: "我的生日礼物呢", replies: [] },
    {
      user: "Sion_____5",
      text: "就像平时那样！轻松的约会吧！",
      replies: [
        { user: "Yuuuuuuushi", text: "我全都听哥的" },
        { user: "Sakufujinnagaya", text: "我的生日礼物呢" },
      ],
    },
  ],
};

const sionInstagramCommentThreads = {
  "sion-01": [
    {
      user: "Yuuuuuuushi",
      text: "photo by：yushi",
      replies: [{ user: "Sion_____5", text: "ushi啊哥爱你" }],
    },
    {
      user: "Ryoyroy",
      text: "你们俩像情侣一样",
      replies: [{ user: "Dykim", text: "哇 同意" }],
    },
  ],
  "sion-02": [
    {
      user: "Sion_____5",
      text: "这家咖啡超级好喝！",
      replies: [{ user: "Yuuuuuuushi", text: "甜品也很好吃" }],
    },
    {
      user: "Dykim",
      text: "他们两个为什么不用练习？",
      replies: [{ user: "Sakufujinnagaya", text: "你以后就知道了" }],
    },
  ],
  "sion-03": [
    {
      user: "陸",
      text: "公开了一个人尽皆知的秘密",
      replies: [{ user: "Sion_____5", text: "有这么明显吗" }],
    },
    {
      user: "Sakufujinnagaya",
      text: "那今天拍横滨物料沦为你们俩玩物的我算什么",
      replies: [{ user: "Ryoyroy", text: "算你倒霉" }],
    },
    { user: "Dykim", text: "哇，祝福祝福", replies: [] },
  ],
  "sion-04": [
    { user: "Ryoyroy", text: "盘点那些偷偷藏不住的瞬间", replies: [] },
    {
      user: "Dykim",
      text: "是温哥，我举报勇志哥把这张要回去了，现在在他床头展览中",
      replies: [
        { user: "Yuuuuuuushi", text: "你的手办真美" },
        { user: "Dykim", text: "我错了。" },
        { user: "Sion_____5", text: "hhhhhhhhh" },
      ],
    },
  ],
  "sion-05": [
    {
      user: "Yuuuuuuushi",
      text: "我们一直在一起吧",
      replies: [],
    },
    {
      user: "Sakufujinnagaya",
      text: "下次牵他不牵我就曝光你们",
      replies: [
        { user: "Sion_____5", text: "生日礼物还要不要？" },
        { user: "Sakufujinnagaya", text: "哥你对我特别好" },
      ],
    },
  ],
  "sion-06": [
    { user: "Yuuuuuuushi", text: "哥", replies: [] },
    { user: "Yuuuuuuushi", text: "我真的马上来", replies: [] },
    { user: "Yuuuuuuushi", text: "一分钟", replies: [] },
    { user: "陸", text: "请问这里是您们的大床房吗？", replies: [] },
    {
      user: "Sakufujinnagaya",
      text: "警惕游戏打到一半抛弃队友挂机去谈恋爱的人。",
      replies: [],
    },
  ],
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

  { type: "date", text: "2023年03月25日 星期六" },
  { type: "input", replies: ["这次放假", "哥去哪里"], time: "12:27" },
  { type: "incoming", text: "嗯？", time: "12:27" },
  { type: "incoming", text: "我吗？我要回木浦", time: "12:27" },
  { type: "input", replies: ["哥一个人吗"], time: "12:27" },
  { type: "incoming", text: "啊，和元彬一起，他说也想去看看呢ㅋㅋ", time: "12:28" },
  { type: "incoming", text: "四月份选秀开拍了不就这段时间了嘛", time: "12:28" },
  { type: "recalled-outgoing", text: "那我呢", time: "12:28" },
  { type: "incoming", text: "嗯？", time: "12:28" },
  { type: "incoming", text: "撤回了什么", time: "12:28" },
  { type: "input", replies: ["没什么", "哥早点回来"], time: "12:28" },

  { type: "date", text: "2023年04月04日 星期二" },
  { type: "incoming", text: "勇志～", time: "12:29" },
  { type: "incoming", text: "今天陪哥出去玩怎么样", time: "12:29" },
  { type: "input", replies: ["今天吗"], time: "12:29" },
  { type: "incoming", text: "对啊", time: "12:29" },
  { type: "incoming", text: "怎么了吗", time: "12:29" },
  { type: "incoming", text: "哥有想买的衣服！需要勇志帮忙参考", time: "12:29" },
  { type: "input", replies: ["哦", "元彬哥今天没有时间陪你吗"], time: "12:30" },
  { type: "incoming", text: "ㅋㅋㅋ我们yushi～", time: "12:30" },
  { type: "incoming", text: "吃醋了？", time: "12:30" },
  { type: "input", replies: ["才不是"], time: "12:30" },
  { type: "incoming", text: "吃醋了？", time: "12:30" },
  { type: "incoming", text: "吃醋了？", time: "12:30" },
  { type: "incoming", text: "开门好不好？哥哥在门口", time: "12:30" },

  { type: "date", text: "2023年04月05日 星期三" },
  { type: "incoming", text: "生日快乐yushi！", time: "00:00" },
  { type: "incoming", text: "长大了啊", time: "00:00" },
  { type: "incoming", text: "成年人", time: "00:00" },
  { type: "input", replies: ["哥"], time: "00:00" },
  { type: "incoming", text: "哎哟", time: "00:00" },
  { type: "incoming", text: "怎么还在哭啊ㅋㅋ", time: "00:00" },
  { type: "incoming", text: "有这么感动吗", time: "00:00" },
  { type: "input", replies: ["有", "哥根本不懂"], time: "00:00" },
  { type: "incoming", text: "啊", time: "00:01" },
  { type: "incoming", text: "勇志感动的话，这个就是哥的目的呀", time: "00:01" },
  { type: "incoming", text: "ㅋㅋ", time: "00:01" },
  {
    type: "input",
    replies: ["哥", "真的谢谢你", "因为你我才没有后悔来到韩国的决定", "接下来开始的lastart，也拜托哥哥了"],
    time: "00:01",
  },
  { type: "incoming", text: "嗯！", time: "00:02" },
  { type: "incoming", text: "吃完蛋糕接着练习双人舞吧！", time: "00:06" },
  { type: "incoming", text: "快点快点ㅋㅋ", time: "00:06" },

  { type: "date", text: "2023年05月03日 星期三" },
  { type: "input", replies: ["哥", "还好吗"], time: "00:07" },
  { type: "incoming", text: "嗯", time: "03:27" },
  { type: "incoming", text: "我没事了", time: "03:27" },
  { type: "incoming", text: "刚刚谢谢勇志", time: "03:27" },
  { type: "input", replies: ["哥", "不用跟我说这些", "累的话，依靠我也是可以的", "明天的排练，交给我吧"], time: "03:30" },
  { type: "incoming", text: "哇", time: "03:30" },
  { type: "incoming", text: "勇志真的长大了呢？", time: "03:30" },
  { type: "input", replies: ["我早就不是宝宝了"], time: "03:31" },
  { type: "incoming", text: "在哥哥这里永远都是ㅋㅋ", time: "03:31" },
  { type: "input", replies: ["什么时候可以成为能为你擦干眼泪的存在呢，是温"], time: "03:31" },
  { type: "recall-only", time: "03:31" },
  { type: "incoming", text: "要不要去吃血肠汤饭？", time: "03:36" },
  { type: "input", replies: ["要！"], time: "03:36" },
  { type: "incoming", text: "走吧！吃完振作起来！", time: "03:36" },

  { type: "date", text: "2023年09月07日 星期四" },
  { type: "input", replies: ["lastart结束了", "哥", "我们这次，真的要一起出道了"], time: "03:38" },

  { type: "date", text: "2024年02月18日 星期日" },
  { type: "incoming", text: "我们的歌今天发布了！", time: "03:38" },
  { type: "incoming", text: "勇志", time: "03:38" },
  { type: "incoming", text: "一直在听呢？", time: "03:38" },
  { type: "incoming", text: "好可爱ㅋㅋㅋ", time: "03:38" },
  { type: "input", replies: ["哥", "这是我们的第一首歌呀", "好神奇"], time: "03:39" },
  { type: "incoming", text: "是啊", time: "03:39" },
  { type: "incoming", text: "好神奇", time: "03:39" },
  { type: "incoming", text: "今天打歌台下那么多人", time: "03:39" },
  { type: "incoming", text: "真的都是为了我们而来的呢", time: "03:39" },

  { type: "date", text: "2024年03月16日 星期六" },
  { type: "incoming", text: "勇志", time: "03:47" },
  { type: "incoming", text: "第一次回归", time: "03:47" },
  { type: "incoming", text: "我们做的好棒", time: "03:47" },
  { type: "incoming", text: "哥真的第一次感觉到这么累", time: "03:47" },
  { type: "input", replies: ["头都抬不起来了呢"], time: "03:48" },
  { type: "incoming", text: "ㅋㅋㅋ", time: "03:48" },
  { type: "incoming", text: "一定会有越来越多的人喜欢我们的", time: "03:48" },
  { type: "incoming", text: "wish！大火吧！", time: "03:48" },

  { type: "date", text: "2024年04月21日 星期日" },
  { type: "input", replies: ["哥", "还不回来吗", "宿舍没有人"], time: "03:49" },
  { type: "incoming", text: "勇志在找我吗", time: "03:49" },
  { type: "incoming", text: "saku说对舞蹈没有信心，我带他在练习室呢ㅋㅋ", time: "03:49" },
  { type: "incoming", text: "怎么了ushi？", time: "03:49" },
  { type: "input", replies: ["没事", "哥先忙"], time: "03:49" },

  { type: "date", text: "2024年08月14日 星期三" },
  { type: "input", replies: ["哥", "最近是休息期呢", "要一起去出道前常去的那家咖啡厅吗"], time: "03:50" },
  { type: "incoming", text: "啊ushi啊", time: "03:51" },
  { type: "incoming", text: "哥刚刚跟riku约好今天一起去圣水呢", time: "03:51" },
  { type: "incoming", text: "怎么办……", time: "03:51" },
  { type: "input", replies: ["哥去忙吧"], time: "03:52" },
  {
    type: "incoming",
    text: "对不起ushi啊",
    time: "03:52",
  },
  {
    type: "incoming",
    text: "之前经纪人姐姐说要尽快和其他成员熟悉起来，不能只有我们两个关系好",
    time: "03:52",
  },
  { type: "incoming", text: "勇志也多多去找成员们聊天吧", time: "03:52" },
  { type: "input", replies: ["嗯"], time: "03:53" },

  { type: "date", text: "2024年11月10日 星期日" },
  { type: "incoming", text: "ushi，经纪人哥说你现在去练习？要不要等哥一起", time: "03:57" },
  { type: "input", replies: ["我和大英一起"], time: "03:58" },
  { type: "incoming", text: "啊", time: "03:58" },
  { type: "input", replies: ["不是哥说不要总是找你，多和成员们接触吗"], time: "03:58" },
  { type: "incoming", text: "嗯", time: "03:58" },
  { type: "incoming", text: "挺好的", time: "03:58" },

  { type: "date", text: "2024年11月24日 星期日" },
  { type: "incoming", text: "是你跟经纪人说我要休息？", time: "23:28" },
  { type: "input", replies: ["怎么"], time: "23:29" },
  { type: "incoming", text: "得能勇志", time: "23:29" },
  { type: "incoming", text: "为什么要替我作决定", time: "23:29" },
  {
    type: "input",
    replies: ["哥现在是什么状态你自己不清楚吗", "越来越瘦，脸色越来越差", "横滨巡演马上要开始了，我让你去休息有什么问题？"],
    time: "23:29",
  },
  {
    type: "incoming",
    text: "我的身体我自己心里有数",
    time: "23:30",
  },
  { type: "incoming", text: "现在根本不是可以放松的时候", time: "23:30" },
  { type: "incoming", text: "你能不能不要总是这么任性", time: "23:30" },
  {
    type: "input",
    replies: ["哥也觉得我是在任性吗？我的关心对你来说是多余的吗"],
    time: "23:30",
  },
  { type: "incoming", text: "我不是那个意思……", time: "23:30" },
  { type: "input", replies: ["那哥就好好想想究竟要说什么", "在这之前我们先都冷静一下吧"], time: "23:31" },

  { type: "date", text: "2024年11月25日 星期一" },
  { type: "incoming", text: "ushi啊", time: "23:40" },
  { type: "incoming", text: "现在讨厌哥了吗", time: "23:40" },
  { type: "input", replies: ["为什么这么说"], time: "23:40" },
  { type: "incoming", text: "今天在横滨集市……", time: "23:40" },
  { type: "incoming", text: "我们一句话都没有说", time: "23:40" },
  { type: "incoming", text: "我不喜欢这样", time: "23:40" },
  { type: "incoming", text: "是因为昨天的事吗？", time: "23:40" },
  { type: "incoming", text: "哥知道错了", time: "23:40" },
  { type: "incoming", text: "对不起，ushi", time: "23:40" },
  { type: "input", replies: ["哥根本什么都不知道"], time: "23:42" },
  { type: "call-audio", text: "31:00", time: "23:42" },
  { type: "voice-message", text: "00:16", time: "21:32" },
  { type: "end" },
];

const chatState = {
  started: false,
  everOpened: false,
  index: 0,
  items: [],
  waiting: false,
  currentReplies: [],
  currentTime: "",
  currentInputTime: "",
  done: false,
  sending: false,
};

function completeChatToEnd() {
  let guard = 0;
  while (!chatState.done && guard < 500) {
    if (chatState.waiting) {
      for (const reply of chatState.currentReplies) {
        addStoryItem(chatBubbleItem("user", reply, { time: chatState.currentInputTime }));
      }
      chatState.waiting = false;
      chatState.currentReplies = [];
      chatState.index += 1;
    } else {
      const previousIndex = chatState.index;
      advanceChat();
      if (chatState.index === previousIndex && !chatState.waiting) break;
    }
    guard += 1;
  }
  chatState.waiting = false;
  chatState.sending = false;
  paintChat();
}

const confessionSubtitles = [
  {
    start: 0,
    end: 10.3,
    text: "哥真的认为我是因为昨天的事闹别扭吗？哥根本就不懂",
  },
  {
    start: 10.3,
    end: 15.5,
    text: "因为我喜欢哥，我喜欢吴是温",
  },
  {
    start: 15.5,
    end: Number.POSITIVE_INFINITY,
    text: "所以我才会那么难过，就因为看到你和别人拥抱，因为你不好好珍惜身体",
  },
];

const promiseSubtitles = [
  {
    start: 0,
    end: 7,
    text: "ushi啊……哥现在心脏砰砰直跳呢？",
  },
  {
    start: 7,
    end: Number.POSITIVE_INFINITY,
    text: "我好像……也喜欢你",
  },
];

let confessionAudio = null;
let promiseAudio = null;

function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("zh-CN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  });
  statusTime.textContent = time;
  lockTime.textContent = time;
}

function setLandscapeMode() {
  phoneFrame.classList.remove("is-landscape");
  phoneScreen.dataset.orientation = "portrait";
}

function setKakaoChatMode(enabled) {
  appScreen.classList.toggle("kakao-chat-mode", enabled);
  phoneScreen.classList.toggle("kakao-chat-mode", enabled);
}

function setLineChatMode(enabled) {
  appScreen.classList.toggle("line-chat-mode", enabled);
  phoneScreen.classList.toggle("line-chat-mode", enabled);
}

function showScreen(name) {
  if (name !== "app") stopAllMedia();
  currentScreen = name;
  lockScreen.hidden = name !== "lock";
  homeScreen.hidden = name !== "home";
  appScreen.hidden = name !== "app";
  phoneScreen.dataset.screen = name;
  if (name === "lock") {
    lockScreen.classList.add("is-active");
    passcodeVisible = false;
    lockHomeView.hidden = false;
    passcodeView.hidden = true;
  } else {
    lockScreen.classList.remove("is-active");
  }
  if (name === "home" && homePager) {
    homePager.scrollTo({ left: 0, behavior: "auto" });
    updateHomeDots(0);
  }
  if (name !== "app") {
    setLandscapeMode(false);
    appHost.innerHTML = "";
    delete phoneScreen.dataset.appTheme;
    setKakaoChatMode(false);
    setLineChatMode(false);
    appScreen.classList.remove("kakao-splash-mode");
    appScreen.classList.remove("line-splash-mode");
    appScreen.classList.remove("naver-splash-mode");
    appScreen.classList.remove("instagram-splash-mode");
    appScreen.classList.remove("youtube-splash-mode");
  }
}

function updateHomeDots(index) {
  if (!homePageDots) return;
  homePageDots.querySelectorAll("button").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });
}

function setupHomePager() {
  if (!homePager || !homePageDots) return;
  const pageCount = homePager.querySelectorAll(".home-page").length;
  const maxPageIndex = Math.max(0, pageCount - 1);
  homePageDots.hidden = pageCount <= 1;
  homePager.addEventListener("scroll", () => {
    const index = Math.round(homePager.scrollLeft / homePager.clientWidth);
    updateHomeDots(Math.max(0, Math.min(maxPageIndex, index)));
  }, { passive: true });
  homePageDots.addEventListener("click", (event) => {
    const button = event.target.closest("[data-home-page]");
    if (!button) return;
    const index = Number(button.dataset.homePage);
    homePager.scrollTo({ left: homePager.clientWidth * index, behavior: "smooth" });
  });
}

function showPasscode() {
  if (currentScreen !== "lock") return;
  passcodeVisible = true;
  lockHomeView.hidden = true;
  passcodeView.hidden = false;
  enteredPasscode = "";
  passcodeError.textContent = "";
  updatePasscodeDots();
}

function cancelPasscode() {
  passcodeVisible = false;
  enteredPasscode = "";
  passcodeError.textContent = "";
  passcodeView.hidden = true;
  lockHomeView.hidden = false;
  updatePasscodeDots();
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
      passcodeVisible = false;
      passcodeView.hidden = true;
      lockHomeView.hidden = false;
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
  if (!button || passcodeLocked || !passcodeVisible) return;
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
  if (currentScreen !== "lock" || passcodeLocked || !passcodeVisible) return;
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

lockHomeView.addEventListener("click", (event) => {
  if (!event.target.closest("button")) {
    showPasscode();
  }
});

let lockSwipeStartY = null;
lockHomeView.addEventListener("pointerdown", (event) => {
  lockSwipeStartY = event.clientY;
});
lockHomeView.addEventListener("pointerup", (event) => {
  if (lockSwipeStartY !== null && lockSwipeStartY - event.clientY > 45) {
    showPasscode();
  }
  lockSwipeStartY = null;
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

function menuIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M3.5 5.5h17v2h-17v-2Zm0 5.5h17v2h-17v-2Zm0 5.5h17v2h-17v-2Z"/></svg>';
}

function smileIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M12 2.7a9.3 9.3 0 1 0 0 18.6 9.3 9.3 0 0 0 0-18.6Zm0 2a7.3 7.3 0 1 1 0 14.6 7.3 7.3 0 0 1 0-14.6ZM8.3 9.2a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm7.4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM7.9 13.2h1.9c.4 1.1 1.2 1.7 2.2 1.7s1.8-.6 2.2-1.7h1.9c-.5 2.1-2 3.5-4.1 3.5s-3.6-1.4-4.1-3.5Z"/></svg>';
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

function searchIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M10.5 3a7.5 7.5 0 1 0 4.7 13.3l4.2 4.2 1.4-1.4-4.2-4.2A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"/></svg>';
}

function addFriendIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M8.7 12.1a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Zm6.8 1.5v-2h-2v-2h2v-2h2v2h2v2h-2v2h-2ZM1.8 21v-2.2c0-3.1 3.1-5.6 6.9-5.6s6.9 2.5 6.9 5.6V21H1.8Z"/></svg>';
}

function gearIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="m9.7 2.5-.6 2a8 8 0 0 0-1.4.8l-2-.5L3.5 8.6l1.4 1.6a8 8 0 0 0 0 1.6l-1.4 1.6 2.2 3.8 2-.5a8 8 0 0 0 1.4.8l.6 2h4.6l.6-2a8 8 0 0 0 1.4-.8l2 .5 2.2-3.8-1.4-1.6a8 8 0 0 0 0-1.6l1.4-1.6-2.2-3.8-2 .5a8 8 0 0 0-1.4-.8l-.6-2H9.7Zm2.3 5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/></svg>';
}

function phoneTabIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M7.4 3.2a2.2 2.2 0 0 1 3 .5l1.7 2.2a2.2 2.2 0 0 1-.2 2.9l-1 .9c.9 1.7 2.3 3.1 4 4l.9-1a2.2 2.2 0 0 1 2.9-.2l2.2 1.7a2.2 2.2 0 0 1 .5 3l-1.1 1.5a4 4 0 0 1-4.3 1.5C10.8 18.5 5.5 13.2 3.8 8a4 4 0 0 1 1.5-4.3l1.5-1.1.6.6Z"/></svg>';
}

function defaultAvatarMarkup(extraClass = "") {
  return `<span class="avatar avatar-default ${extraClass}" aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d="M12 12a4.2 4.2 0 1 0 0-8.4A4.2 4.2 0 0 0 12 12Zm-7.5 8.4c0-3.5 3.4-6.3 7.5-6.3s7.5 2.8 7.5 6.3H4.5Z"/></svg>
  </span>`;
}

function kakaoBottomNav(active) {
  const peopleClass = active === "friends" ? "is-active" : "";
  const chatClass = active === "chats" ? "is-active" : "";
  return `<nav class="kakao-tabs" aria-label="KakaoTalk 导航">
    <button class="kakao-tab ${peopleClass}" type="button" data-action="kakao-friends" aria-label="好友">${peopleIconSvg()}</button>
    <button class="kakao-tab ${chatClass}" type="button" data-action="kakao-chats" aria-label="聊天">${chatTabIconSvg()}<b class="tab-badge">1</b></button>
    <button class="kakao-tab" type="button" aria-label="通话">${phoneTabIconSvg()}</button>
    <button class="kakao-tab" type="button" data-action="kakao-more" aria-label="更多">${moreTabIconSvg()}</button>
  </nav>`;
}

function renderKakaoSplash() {
  phoneScreen.dataset.appTheme = "kakao-splash";
  appScreen.classList.add("kakao-splash-mode");
  appHost.innerHTML = `<div class="kakao-splash-page"><img src="${embeddedImage("kakaoSplash", "assets/kakao-splash.jpg")}" alt="KakaoTalk 启动画面"></div>`;
  window.setTimeout(() => {
    if (appHost.querySelector(".kakao-splash-page")) {
      appScreen.classList.remove("kakao-splash-mode");
      renderKakaoFriends();
    }
  }, 1000);
}

function renderKakaoFriends() {
  setKakaoChatMode(false);
  phoneScreen.dataset.appTheme = "light";
  const friends = ["元彬哥", "灿荣", "陸", "辽", "栽禧", "saku", "anton", "ryo"];
  appHost.innerHTML = `<div class="app-page kakao-friends-page">
    <header class="kakao-friend-topbar">
      <h1>好友</h1>
      <button class="kakao-tool" type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button class="kakao-tool" type="button" aria-label="添加好友">${addFriendIconSvg()}</button>
      <button class="kakao-tool" type="button" aria-label="设置">${gearIconSvg()}</button>
    </header>
    <div class="scroll-body kakao-friends-scroll">
      <button class="self-profile-row" type="button">
        <img class="avatar" src="assets/owner-avatar.jpg" alt="yushi头像">
        <span class="self-name">yushi</span>
        <span class="profile-pill">Profile +</span>
      </button>
      <div class="kakao-section-label"><span>通讯录好友</span><i></i></div>
      <button class="friend-row invite-row" type="button">
        <span class="invite-avatar">${addFriendIconSvg()}</span>
        <span class="friend-row-copy"><strong>邀请好友加入 KakaoTalk</strong></span>
      </button>
      <button class="friend-row list-row" type="button" data-action="open-chat">
        <img class="avatar" src="assets/wu-avatar.jpg" alt="吴是温头像">
        <span class="friend-row-copy"><strong>是温哥哥</strong></span>
      </button>
      ${friends.map((name) => `
        <button class="friend-row" type="button">
          ${defaultAvatarMarkup()}
          <span class="friend-row-copy"><strong>${escapeHTML(name)}</strong></span>
        </button>
      `).join("")}
    </div>
    ${kakaoBottomNav("friends")}
  </div>`;
}

function renderKakaoChatList() {
  setKakaoChatMode(false);
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="app-page kakao-friends-page">
    <header class="kakao-friend-topbar">
      <h1>聊天</h1>
      <button class="kakao-tool" type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button class="kakao-tool" type="button" aria-label="添加好友">${addFriendIconSvg()}</button>
      <button class="kakao-tool" type="button" aria-label="设置">${gearIconSvg()}</button>
    </header>
    <div class="scroll-body kakao-friends-scroll">
      <button class="friend-row list-row chat-list-row" type="button" data-action="open-chat">
        <img class="avatar" src="assets/wu-avatar.jpg" alt="吴是温头像">
        <span class="friend-row-copy">
          <strong>是温哥哥 <span>21:32</span></strong>
          <p>语音消息 · 00:16</p>
        </span>
        <b class="row-unread">1</b>
      </button>
      ${otherChats.map((chat) => `
        <button class="friend-row list-row other-chat-row" type="button" data-action="open-other-chat" data-chat-id="${chat.id}">
          ${defaultAvatarMarkup("other-avatar")}
          <span class="friend-row-copy">
            <strong>${escapeHTML(chat.name)} <span>${escapeHTML(chat.time)}</span></strong>
            <p>${escapeHTML(chat.preview)}</p>
          </span>
        </button>
      `).join("")}
      <section class="kakao-ad-section" aria-label="广告">
        <h2>广告</h2>
        ${kakaoAds.map((ad) => `
          <button class="kakao-ad-row" type="button" data-action="open-ad" data-ad-id="${ad.id}">
            <img class="kakao-ad-avatar" src="${ad.icon}" alt="${escapeHTML(ad.name)}图标">
            <span class="kakao-ad-copy">
              <strong>${escapeHTML(ad.name)}</strong>
              <span>（广告）${escapeHTML(ad.preview)}</span>
            </span>
            <span class="kakao-ad-side">
              <time>${escapeHTML(ad.time)}</time>
              ${ad.read ? "" : `<b class="ad-unread">${ad.unread}</b>`}
            </span>
          </button>
        `).join("")}
      </section>
    </div>
    ${kakaoBottomNav("chats")}
  </div>`;
}

function renderKakaoAd(id) {
  const ad = kakaoAds.find((item) => item.id === id);
  if (!ad) {
    renderKakaoChatList();
    return;
  }
  ad.read = true;
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="app-page kakao-ad-page">
    <header class="kakao-friend-topbar ad-detail-topbar">
      <button class="icon-button" type="button" data-action="kakao-chats" aria-label="返回聊天列表">${backIconSvg()}</button>
      <h1>${escapeHTML(ad.name)}</h1>
      <button class="icon-button" type="button" data-action="kakao-more" aria-label="更多">${menuIconSvg()}</button>
    </header>
    <div class="scroll-body ad-detail-scroll">
      <article class="ad-detail-card">
        <div class="ad-detail-brand">
          <img class="kakao-ad-avatar ad-detail-avatar" src="${ad.icon}" alt="${escapeHTML(ad.name)}图标">
          <div><span class="ad-label">广告</span><h2>${escapeHTML(ad.name)}</h2></div>
        </div>
        <p>${escapeHTML(ad.content)}</p>
        <time>${escapeHTML(ad.time)}</time>
      </article>
    </div>
    ${kakaoBottomNav("chats")}
  </div>`;
}

function renderKakaoMore() {
  setKakaoChatMode(false);
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="app-page kakao-friends-page">
    <header class="kakao-friend-topbar"><h1>更多</h1></header>
    <div class="scroll-body kakao-more-list">
      <button class="more-row" type="button" data-action="home"><span>${homeIconSvg()}</span>返回手机主页</button>
      <button class="more-row" type="button" data-action="kakao-friends"><span>${peopleIconSvg()}</span>返回好友</button>
    </div>
    ${kakaoBottomNav("more")}
  </div>`;
}

function renderOtherChat(id) {
  const chat = otherChats.find((item) => item.id === id);
  if (!chat) {
    renderKakaoChatList();
    return;
  }
  setKakaoChatMode(true);
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="app-page chat-page other-chat-page">
    <div class="topbar chat-topbar">
      <button class="icon-button" type="button" data-action="kakao-chats" aria-label="返回聊天列表">${backIconSvg()}</button>
      <h1>${escapeHTML(chat.name)}</h1>
      <button class="icon-button" type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button class="icon-button" type="button" data-action="kakao-more" aria-label="更多">${menuIconSvg()}</button>
    </div>
    <div class="scroll-body chat-scroll other-chat-scroll" aria-label="${escapeHTML(chat.name)}的聊天记录"></div>
  </div>`;

  const scroll = appHost.querySelector(".other-chat-scroll");
  let previousSide = null;
  chat.messages.forEach((message) => {
    if (message.type === "date") {
      const date = document.createElement("div");
      date.className = "chat-date";
      date.textContent = message.text;
      scroll.appendChild(date);
      previousSide = null;
      return;
    }
    const row = document.createElement("div");
    row.className = "message-row" + (message.side === "me" ? " is-user" : "") +
      (message.side === "them" && previousSide === "them" ? " is-continuation" : "");
    if (message.side === "them" && previousSide !== "them") {
      row.insertAdjacentHTML("beforeend", defaultAvatarMarkup("message-avatar avatar-default"));
    }
    const stack = document.createElement("div");
    stack.className = "message-stack";
    if (message.side === "them" && previousSide !== "them") {
      const name = document.createElement("p");
      name.className = "message-name";
      name.textContent = chat.name;
      stack.appendChild(name);
    }
    const line = document.createElement("div");
    line.className = "message-line";
    if (message.side === "me") line.appendChild(createTime(message.time));
    const bubble = document.createElement("p");
    bubble.className = "message-bubble";
    bubble.textContent = message.text;
    line.appendChild(bubble);
    if (message.side !== "me") line.appendChild(createTime(message.time));
    stack.appendChild(line);
    row.appendChild(stack);
    scroll.appendChild(row);
    previousSide = message.side;
  });
  scroll.scrollTop = scroll.scrollHeight;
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

function chatMediaItem(side, text, meta, time = "") {
  return { kind: "media", side, text, meta, time };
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
      chatState.currentTime = "";
      chatState.index += 1;
      continue;
    }

    if (event.type === "system") {
      addStoryItem({ kind: "system", text: event.text });
      chatState.index += 1;
      continue;
    }

    if (event.type === "incoming") {
      if (event.time) chatState.currentTime = event.time;
      addStoryItem(chatBubbleItem("wu", event.text, { time: event.time || chatState.currentTime }));
      chatState.index += 1;
      continue;
    }

    if (event.type === "incoming-media") {
      if (event.time) chatState.currentTime = event.time;
      addStoryItem(chatMediaItem("wu", event.text, event.meta, event.time || chatState.currentTime));
      chatState.index += 1;
      continue;
    }

    if (event.type === "outgoing-media") {
      if (event.time) chatState.currentTime = event.time;
      addStoryItem(chatMediaItem("user", event.text, event.meta, event.time || chatState.currentTime));
      chatState.index += 1;
      continue;
    }

    if (event.type === "recalled-outgoing") {
      if (event.time) chatState.currentTime = event.time;
      addStoryItem({
        kind: "recalled",
        text: event.text,
        time: event.time || chatState.currentTime,
      });
      chatState.index += 1;
      continue;
    }

    if (event.type === "recall-only") {
      if (event.time) chatState.currentTime = event.time;
      addStoryItem({
        kind: "recall-only",
        time: event.time || chatState.currentTime,
      });
      chatState.index += 1;
      continue;
    }

    if (event.type === "call-audio") {
      if (event.time) chatState.currentTime = event.time;
      addStoryItem({
        kind: "call-audio",
        text: event.text,
        time: event.time || chatState.currentTime,
      });
      chatState.index += 1;
      continue;
    }

    if (event.type === "voice-message") {
      if (event.time) chatState.currentTime = event.time;
      addStoryItem({
        kind: "voice",
        text: event.text,
        time: event.time || chatState.currentTime,
      });
      chatState.index += 1;
      continue;
    }

    if (event.type === "input") {
      if (event.time) chatState.currentTime = event.time;
      chatState.waiting = true;
      chatState.currentReplies = event.replies || [];
      chatState.currentInputTime = event.time || chatState.currentTime;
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

  let previousSide = null;
  chatState.items.forEach((item) => {
    const isMessage = ["bubble", "media", "voice"].includes(item.kind);
    item.showHeader = !(isMessage && item.side === "wu" && previousSide === "wu");
    scroll.appendChild(renderChatItem(item));
    previousSide = isMessage ? item.side : null;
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

  if (item.kind === "recall-only") {
    const row = document.createElement("div");
    row.className = "message-row is-user recall-row";
    row.appendChild(createRecallLine(item, false));
    return row;
  }

  if (item.kind === "recalled") {
    const row = document.createElement("div");
    row.className = "message-row is-user recall-row";
    row.appendChild(createRecallLine(item, true));
    return row;
  }

  if (item.kind === "call-audio") {
    const row = document.createElement("div");
    row.className = "message-row is-user";
    const stack = document.createElement("div");
    stack.className = "message-stack user-stack";
    const line = document.createElement("div");
    line.className = "message-line";
    line.appendChild(createTime(item.time));
    const readCount = document.createElement("span");
    readCount.className = "message-count";
    readCount.textContent = "1";
    line.appendChild(readCount);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "kakao-call-bubble";
    button.dataset.action = "play-confession";
    button.setAttribute("aria-label", "播放 31:00 的语音通话");
    button.innerHTML = `<span class="kakao-call-mark">${phoneHandsetSvg()}</span><span>${escapeHTML(item.text)}</span>`;
    line.appendChild(button);
    stack.appendChild(line);
    row.appendChild(stack);
    return row;
  }

  if (item.kind === "voice") {
    const row = document.createElement("div");
    row.className = "message-row voice-row" + (item.showHeader === false ? " is-continuation" : "");
    if (item.showHeader !== false) {
      const avatar = document.createElement("img");
      avatar.className = "message-avatar";
      avatar.src = "assets/wu-avatar.jpg";
      avatar.alt = "";
      row.appendChild(avatar);
    }
    const stack = document.createElement("div");
    stack.className = "message-stack";
    if (item.showHeader !== false) {
      const name = document.createElement("p");
      name.className = "message-name";
      name.textContent = "是温哥哥";
      stack.appendChild(name);
    }
    const wrap = document.createElement("div");
    wrap.className = "voice-message-wrap";
    const voiceMain = document.createElement("div");
    voiceMain.className = "voice-main";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "voice-bubble";
    button.dataset.action = "play-promise";
    button.setAttribute("aria-label", "播放吴是温的语音消息");
    button.innerHTML = `<span class="voice-play-icon" aria-hidden="true"></span><span>${escapeHTML(item.text)}</span>`;
    voiceMain.appendChild(button);
    const unread = document.createElement("b");
    unread.className = "voice-unread";
    unread.textContent = "1";
    voiceMain.appendChild(unread);
    const caption = document.createElement("span");
    caption.className = "voice-caption";
    caption.dataset.voiceCaption = "promise";
    caption.hidden = true;
    caption.textContent = promiseSubtitles[0].text;
    voiceMain.appendChild(caption);
    wrap.appendChild(voiceMain);
    wrap.appendChild(createTime(item.time));
    stack.appendChild(wrap);
    row.appendChild(stack);
    return row;
  }

  if (item.kind === "media") {
    const row = document.createElement("div");
    row.className = "message-row" + (item.side === "user" ? " is-user" : "") + (item.showHeader === false ? " is-continuation" : "");

    if (item.side === "wu" && item.showHeader !== false) {
      const avatar = document.createElement("img");
      avatar.className = "message-avatar";
      avatar.src = "assets/wu-avatar.jpg";
      avatar.alt = "";
      row.appendChild(avatar);
    }

    const stack = document.createElement("div");
    stack.className = "message-stack";
    if (item.side === "wu" && item.showHeader !== false) {
      const name = document.createElement("p");
      name.className = "message-name";
      name.textContent = "是温哥哥";
      stack.appendChild(name);
    }
    const media = document.createElement("div");
    media.className = "message-media";
    media.innerHTML = `<strong>${escapeHTML(item.text)}</strong><span>${escapeHTML(item.meta)}</span>`;
    const line = document.createElement("div");
    line.className = "message-line";
    line.appendChild(media);
    line.appendChild(createTime(item.time));
    stack.appendChild(line);
    row.appendChild(stack);
    return row;
  }

  const row = document.createElement("div");
  row.className = "message-row" + (item.side === "user" ? " is-user" : "") + (item.showHeader === false ? " is-continuation" : "");

  if (item.side === "wu" && item.showHeader !== false) {
    const avatar = document.createElement("img");
    avatar.className = "message-avatar";
    avatar.src = "assets/wu-avatar.jpg";
    avatar.alt = "";
    row.appendChild(avatar);
  }

  const stack = document.createElement("div");
  stack.className = "message-stack";

  if (item.side === "wu" && item.showHeader !== false) {
    const name = document.createElement("p");
    name.className = "message-name";
    name.textContent = "是温哥哥";
    stack.appendChild(name);
  }

  const bubble = document.createElement("p");
  bubble.className = "message-bubble";
  bubble.textContent = item.text;
  const line = document.createElement("div");
  line.className = "message-line";
  if (item.side === "user") line.appendChild(createTime(item.time));
  line.appendChild(bubble);
  if (item.side !== "user") line.appendChild(createTime(item.time));
  stack.appendChild(line);
  row.appendChild(stack);
  return row;
}

function createTime(time) {
  const meta = document.createElement("span");
  meta.className = "message-meta";
  meta.textContent = time || "";
  return meta;
}

function createRecallLine(item, withBubble) {
  const stack = document.createElement("div");
  stack.className = "message-stack user-stack";
  const line = document.createElement("div");
  line.className = "message-line recall-line";
  line.appendChild(createTime(item.time));
  const recall = document.createElement("span");
  recall.className = "recall-bubble";
  recall.setAttribute("aria-label", "消息已撤回");
  recall.innerHTML = `
    <span class="recall-arrow">
      <svg viewBox="0 0 24 24"><path d="M19 8a8 8 0 1 0 1 7h-2.2A6 6 0 1 1 17.3 9.4L14 13h8V5l-3 3Z"/></svg>
    </span>
    <span class="recall-cross">
      <svg viewBox="0 0 24 24"><path d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z"/></svg>
    </span>`;
  line.appendChild(recall);
  if (withBubble) {
    const bubble = document.createElement("p");
    bubble.className = "message-bubble";
    bubble.textContent = item.text;
    line.appendChild(bubble);
  }
  stack.appendChild(line);
  return stack;
}

function renderKakaoChat() {
  setKakaoChatMode(true);
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="app-page chat-page">
    <div class="topbar chat-topbar">
      <button class="icon-button" type="button" data-action="kakao-friends" aria-label="返回好友">${backIconSvg()}</button>
      <h1>是温哥哥</h1>
      <button class="icon-button" type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button class="icon-button" type="button" data-action="kakao-more" aria-label="更多">${menuIconSvg()}</button>
    </div>
    <div class="scroll-body chat-scroll" aria-live="polite"></div>
    <div class="chat-composer">
      <p class="chat-hint">可自由输入；发送后按聊天记录继续</p>
      <button class="quick-reply" type="button" data-action="quick-reply" hidden></button>
      <div class="composer-row">
        <button class="composer-plus" type="button" aria-label="添加内容">+</button>
        <input class="chat-input" type="text" maxlength="120" autocomplete="off" enterkeyhint="send" placeholder="" aria-label="聊天回复">
        <button class="chat-send" type="button" data-action="send-chat" aria-label="发送回复">${smileIconSvg()}</button>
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
    replies.forEach((reply) => addStoryItem(chatBubbleItem("user", reply, { time: chatState.currentInputTime })));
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

function noteTitle(text) {
  const firstSentence = text.split(/[。！？]/)[0];
  const title = firstSentence.length > 26 ? firstSentence.slice(0, 26) + "…" : firstSentence;
  return title || text.slice(0, 26);
}

function renderNotes() {
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="app-page notes-page">
    <header class="notes-topbar">
      <button class="notes-round-button" type="button" data-action="home" aria-label="返回主页">${backIconSvg()}</button>
      <strong>备忘录</strong>
      <button class="notes-round-button" type="button" aria-label="更多">${moreTabIconSvg()}</button>
    </header>
    <div class="scroll-body notes-scroll">
      <div class="notes-heading">
        <h1>备忘录</h1>
        <p>2018 - 2024</p>
      </div>
      ${Object.entries(notesByYear).map(([year, notes]) => `
        <section class="notes-year">
          <h2>${year}年</h2>
          <div class="notes-group">
            ${notes.map((note, index) => `
              <button class="note-row" type="button" data-action="open-note" data-note-year="${year}" data-note-index="${index}">
                <strong>${escapeHTML(noteTitle(note))}</strong>
                <span><time>${year}年</time>${escapeHTML(note)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
    <div class="notes-toolbar">
      <span class="notes-search">${searchIconSvg()}<em>搜索</em></span>
      <button type="button" aria-label="新建备忘录">
        <svg viewBox="0 0 24 24"><path d="M5 3h10l5 5v13H5V3Zm2 2v14h11V9h-4V5H7Zm9 1.4V7h.6L16 6.4Z"/></svg>
      </button>
    </div>
  </div>`;
}

function renderNoteDetail(year, index) {
  const text = notesByYear[year]?.[index];
  if (!text) {
    renderNotes();
    return;
  }
  appHost.innerHTML = `<div class="app-page note-detail-page">
    <header class="note-detail-topbar">
      <button class="notes-round-button" type="button" data-action="notes" aria-label="返回备忘录">${backIconSvg()}</button>
      <span></span>
      <div class="note-detail-actions">
        <button type="button" aria-label="分享">
          <svg viewBox="0 0 24 24"><path d="M11 15h2V7.8l2.6 2.6 1.4-1.4L12 4 7 9l1.4 1.4L11 7.8V15Zm-6-4h3v2H7v8h10v-8h-1v-2h3v12H5V11Z"/></svg>
        </button>
        <button type="button" aria-label="更多">${moreTabIconSvg()}</button>
      </div>
    </header>
    <div class="scroll-body note-detail-scroll">
      <time class="note-detail-date">${year}年</time>
      <p class="note-detail-body">${escapeHTML(text)}</p>
    </div>
    <div class="note-detail-footer">
      <span class="note-detail-tools">
        <svg viewBox="0 0 24 24"><path d="M5 5h14v2H5V5Zm0 6h14v2H5v-2Zm0 6h9v2H5v-2Z"/></svg>
        <svg viewBox="0 0 24 24"><path d="m16.9 4.2 2.9 2.9L8.7 18.2l-4.1 1.2 1.2-4.1L16.9 4.2Zm0 2.8L7.6 16.3l2.1 2.1L19 9.1l-2.1-2.1Z"/></svg>
        <span>A</span>
      </span>
      <button class="note-edit-button" type="button" aria-label="编辑">
        <svg viewBox="0 0 24 24"><path d="m16.9 4.2 2.9 2.9L8.7 18.2l-4.1 1.2 1.2-4.1L16.9 4.2Z"/></svg>
      </button>
    </div>
  </div>`;
}

function papagoChevron() {
  return '<svg class="papago-chevron" viewBox="0 0 24 24"><path d="m7.5 9.5 4.5 4.4 4.5-4.4 1.2 1.3-5.7 5.6-5.7-5.6 1.2-1.3Z"/></svg>';
}

function papagoSwapIcon() {
  return '<svg viewBox="0 0 24 24"><path d="M7 5h11l-2.5-2.5L17 1l5 5-5 5-1.5-1.5L18 7H7V5Zm10 12H6l2.5 2.5L7 21l-5-5 5-5 1.5 1.5L6 15h11v2Z"/></svg>';
}

function papagoStarIcon() {
  return '<svg viewBox="0 0 24 24"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2-4.6-4.4 6.3-.9L12 2.8Zm0 3.2-2 4.1-4.5.7 3.3 3.2-.8 4.4 4-2.1 4 2.1-.8-4.4 3.3-3.2-4.5-.7-2-4.1Z"/></svg>';
}

function papagoTargetText() {
  return papagoTargetLanguage === "ko" ? "韩文" : "中文";
}

function renderPapago() {
  papagoView = "home";
  phoneScreen.dataset.appTheme = "light";
  const target = papagoTargetText();
  appHost.innerHTML = `<div class="app-page papago-page">
    <main class="papago-main">
      <header class="papago-header">
        <button class="papago-icon-button papago-menu-button" type="button" data-action="papago-menu" aria-label="打开菜单">
          <svg viewBox="0 0 24 24"><path d="M3.5 5h17v2h-17V5Zm0 6h17v2h-17v-2Zm0 6h17v2h-17v-2Z"/></svg><i></i>
        </button>
        <strong>papago</strong>
        <button class="papago-trend" type="button" aria-label="Papago Trend">
          <img src="assets/icons/papago.jpg" alt="">
          <span>Trend</span>
        </button>
      </header>
      <div class="papago-language-row">
        <button type="button">日文${papagoChevron()}</button>
        <button class="papago-swap" type="button" aria-label="切换语言">${papagoSwapIcon()}</button>
        <button type="button" data-action="papago-toggle-target">${target}${papagoChevron()}</button>
      </div>
      <div class="papago-empty">输入要翻译的内容</div>
      <div class="papago-modes">
        <button class="papago-mode mode-voice" type="button">
          <svg viewBox="0 0 24 24"><path d="M12 2.5a3.2 3.2 0 0 1 3.2 3.2v5.2a3.2 3.2 0 0 1-6.4 0V5.7A3.2 3.2 0 0 1 12 2.5Zm-1 13.3v2.1a5 5 0 0 1-3.8-3.9H5.1a7.2 7.2 0 0 0 5.9 5.8v1.7h2v-1.7a7.2 7.2 0 0 0 5.9-5.8h-2.1a5 5 0 0 1-3.8 3.9v-2.1h-2Z"/></svg>
          <span>语音</span>
        </button>
        <button class="papago-mode mode-chat" type="button">
          <svg viewBox="0 0 24 24"><path d="M4 3h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v9h4.4L10 15.3V14h7V5H4Zm13.5 7h1a2 2 0 0 0 2-2V7h2v7a2 2 0 0 1-2 2h-1v3l-4-3h-2v-2h4Z"/></svg>
          <span>对话</span>
        </button>
        <button class="papago-mode mode-image" type="button">
          <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4V4Zm2 2v9.2l3.1-3.1 2.8 2.8 2-2 3.1 3.1V6H6Zm3 2a1.8 1.8 0 1 1 0 3.6A1.8 1.8 0 0 1 9 8Z"/></svg>
          <span>图片</span>
        </button>
        <button class="papago-mode mode-doc" type="button">
          <svg viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5V2Zm2 2v16h10V9h-4V4H7Zm8 .8V7h2.2L15 4.8Z"/></svg>
          <span>文件翻译</span>
        </button>
      </div>
    </main>
    ${papagoDrawerOpen ? renderPapagoDrawer() : ""}
  </div>`;
}

function renderPapagoDrawer() {
  const menuIcon = (path) => `<svg viewBox="0 0 24 24"><path d="${path}"/></svg>`;
  return `<div class="papago-drawer-scrim" data-action="papago-menu"></div>
    <aside class="papago-drawer" aria-label="Papago菜单">
      <div class="papago-account">
        <span>欢迎！</span>
        <div><strong>Yushi</strong><button type="button">退出 <b>›</b></button></div>
      </div>
      <div class="papago-drawer-tabs">
        <button type="button">收藏</button>
        <button type="button" data-action="papago-history">翻译历史记录</button>
      </div>
      <button class="papago-trend-card" type="button">
        <img src="assets/icons/papago.jpg" alt="">
        <span><strong>Papago Trend</strong><small>此刻韩国的No.1是什么？</small></span>
        <b>›</b>
      </button>
      <nav class="papago-menu-list">
        <button type="button">${menuIcon("M5 3h14v18H5V3Zm2 2v14h10V5H7Z")}词汇表</button>
        <button type="button">${menuIcon("M12 2.5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19Zm6.9 8.5h-3a14 14 0 0 0-1.1-5.4 7.6 7.6 0 0 1 4.1 5.4Zm-6.9-6.7c1 1.5 1.8 3.7 2 5.7h-4c.2-2 1-4.2 2-5.7ZM5.1 13h3a14 14 0 0 0 1.1 5.4A7.6 7.6 0 0 1 5.1 13Zm3-2h-3a7.6 7.6 0 0 1 4.1-5.4A14 14 0 0 0 8.1 11ZM12 19.2c-1-1.5-1.8-3.7-2-5.7h4c-.2 2-1 4.2-2 5.7Zm2.8-.8a14 14 0 0 0 1.1-5.4h3a7.6 7.6 0 0 1-4.1 5.4Z")}网站翻译</button>
        <button type="button">${menuIcon("M5 5h14v14H5V5Zm2 2v10h10V7H7Z")}离线翻译 <em>N</em></button>
        <button type="button">${menuIcon("M4 4h16v16H4V4Zm2 2v12h12V6H6Z")}国际会话</button>
        <button type="button">${menuIcon("M5 4h14v16H5V4Zm2 2v12h10V6H7Z")}词卡</button>
        <button type="button">${menuIcon("M5 4v16M9 6v12M13 3v18M17 7v10M21 5v14")}设置</button>
      </nav>
      <button class="papago-default-card" type="button">
        <span class="papago-check">✓</span>
        <span><strong>默认翻译 APP 设置 ›</strong><small>将 Papago 设置为默认翻译 APP，并自由翻译文本吧！</small></span>
      </button>
      <button class="papago-mini" type="button"><img src="assets/icons/papago.jpg" alt="">Papago Mini <b>›</b></button>
      <button class="papago-home-link" type="button" data-action="home">
        ${homeIconSvg()}<span>返回手机主页</span>
      </button>
    </aside>`;
}

function papagoRecordTranslation(record) {
  return papagoTargetLanguage === "ko" ? record.korean : record.chinese;
}

function renderPapagoHistory() {
  papagoView = "history";
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="app-page papago-history-page">
    <header class="papago-subheader">
      <button class="papago-back" type="button" data-action="papago-main" aria-label="返回 Papago">←</button>
      <strong>翻译历史记录</strong>
      <button class="papago-edit" type="button">编辑</button>
    </header>
    <div class="papago-history-list">
      ${papagoRecords.map((record) => `
        <button class="papago-history-item" type="button" data-action="papago-record" data-record-id="${record.id}">
          <span class="papago-history-text">
            <b>${escapeHTML(record.japanese)}</b>
            <em>${escapeHTML(papagoRecordTranslation(record))}</em>
          </span>
          <span class="papago-history-star">${papagoStarIcon()}</span>
        </button>
      `).join("")}
    </div>
  </div>`;
}

function renderPapagoRecord(id) {
  papagoView = "record";
  papagoCurrentRecord = id;
  const record = papagoRecords.find((item) => item.id === id);
  if (!record) {
    renderPapagoHistory();
    return;
  }
  const target = papagoRecordTranslation(record);
  appHost.innerHTML = `<div class="app-page papago-record-page">
    <header class="papago-record-header">
      <button class="papago-back" type="button" data-action="papago-history" aria-label="返回翻译历史">←</button>
      <button type="button">日文${papagoChevron()}</button>
      <span class="papago-swap papago-swap-small">${papagoSwapIcon()}</span>
      <button type="button" data-action="papago-toggle-target">${papagoTargetText()}${papagoChevron()}</button>
      <button class="papago-settings-icon" type="button" aria-label="设置">
        <svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14M8 5v4M15 10v4M10 15v4"/></svg>
      </button>
    </header>
    <div class="papago-record-body">
      <section class="papago-source-area">
        <div class="papago-utility-row">
          <span class="papago-round-tool">${papagoSpeakerSvg()}</span>
          <span class="papago-round-tool">${papagoCopySvg()}</span>
          <span class="papago-clear">×</span>
        </div>
        <p class="papago-japanese-text">${escapeHTML(record.japanese)}</p>
      </section>
      <section class="papago-result-area">
        <div class="papago-utility-row">
          <span class="papago-round-tool">${papagoSpeakerSvg()}</span>
          <span class="papago-round-tool">${papagoCopySvg()}</span>
        </div>
        <p class="papago-result-text">${escapeHTML(target)}</p>
        <div class="papago-feedback">
          <button type="button">很好</button>
          <button type="button">不自然</button>
        </div>
        <div class="papago-dictionary-card">
          <strong>日文翻译记录</strong>
          <p>当前译文为${papagoTargetText()}。点击顶部语言名称可切换韩文或中文。</p>
        </div>
      </section>
    </div>
    <div class="papago-record-footer">
      <span>${papagoCopySvg()}</span>
      <span>${papagoStarIcon()}</span>
      <span class="papago-kana">あ</span>
      <span class="papago-expand">⛶</span>
    </div>
  </div>`;
}

function lineActionIcon(type) {
  const paths = {
    bookmark: "M6 3h12v18l-6-4-6 4V3Zm2 2v12l4-2.7 4 2.7V5H8Z",
    bell: "M12 2.5a6.5 6.5 0 0 0-6.5 6.5v4.2L3.4 17h17.2l-2.1-3.8V9A6.5 6.5 0 0 0 12 2.5Zm-2 16h4a2 2 0 0 1-4 0Z",
    friend: "M9 11.8a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-2.4c0-3 3.1-5.4 7-5.4s7 2.4 7 5.4V21H2Zm14.5-10.9a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2ZM17 13.3c2.8.2 5 2.4 5 5.1V21h-4v-2.4c0-2-.8-3.8-2.2-5l1.2-.3Z",
    settings: "m9.7 2.5-.6 2a8 8 0 0 0-1.4.8l-2-.5L3.5 8.6l1.4 1.6a8 8 0 0 0 0 1.6l-1.4 1.6 2.2 3.8 2-.5a8 8 0 0 0 1.4.8l.6 2h4.6l.6-2a8 8 0 0 0 1.4-.8l2 .5 2.2-3.8-1.4-1.6a8 8 0 0 0 0-1.6l1.4-1.6-2.2-3.8-2 .5a8 8 0 0 0-1.4-.8l-.6-2H9.7Zm2.3 5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
    phone: "M7.4 3.2a2.2 2.2 0 0 1 3 .5l1.7 2.2a2.2 2.2 0 0 1-.2 2.9l-1 .9c.9 1.7 2.3 3.1 4 4l.9-1a2.2 2.2 0 0 1 2.9-.2l2.2 1.7a2.2 2.2 0 0 1 .5 3l-1.1 1.5a4 4 0 0 1-4.3 1.5C10.8 18.5 5.5 13.2 3.8 8a4 4 0 0 1 1.5-4.3l1.5-1.1.6.6Z",
  };
  return `<svg viewBox="0 0 24 24"><path d="${paths[type]}"/></svg>`;
}

function renderLineSplash() {
  setLineChatMode(false);
  phoneScreen.dataset.appTheme = "line-splash";
  appScreen.classList.add("line-splash-mode");
  appHost.innerHTML = `<div class="line-splash-page"><img src="${embeddedImage("lineSplash", "assets/line-splash.jpg")}" alt="LINE"></div>`;
  window.setTimeout(() => {
    if (appHost.querySelector(".line-splash-page")) {
      appScreen.classList.remove("line-splash-mode");
      renderLineHome();
    }
  }, 1000);
}

function renderLineHome() {
  setLineChatMode(false);
  phoneScreen.dataset.appTheme = "light";
  appScreen.classList.remove("line-splash-mode");
  appHost.innerHTML = `<div class="app-page line-page">
    <header class="line-home-toolbar">
      <span></span>
      <div>
        <button type="button" aria-label="收藏">${lineActionIcon("bookmark")}</button>
        <button type="button" aria-label="通知">${lineActionIcon("bell")}</button>
        <button type="button" aria-label="添加好友">${lineActionIcon("friend")}</button>
        <button type="button" aria-label="设置">${lineActionIcon("settings")}</button>
      </div>
    </header>
    <div class="scroll-body line-home-scroll">
      <section class="line-profile">
        <div>
          <h1>Yushi</h1>
          <p>I'm yushi :-) I love my life</p>
        </div>
        <img src="assets/line-avatar.jpg" alt="Yushi头像">
      </section>
      <div class="line-search"><span>${searchIconSvg()}</span><em>Search</em><i></i></div>
      <section class="line-services">
        <h2>Services <span>See all</span></h2>
        <div class="line-service-grid">
          <button type="button"><span class="line-service-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.3 10h.1M15.6 10h.1M8.5 14c1.5 1.5 5.5 1.5 7 0"/></svg></span><small>Stickers</small></button>
          <button type="button"><span class="line-service-icon"><svg viewBox="0 0 24 24"><path d="M8 9h8l-4 11L8 9Z"/><path d="m7 18 9-9 2 2-9 9H7v-2Z"/><path d="M9 4h6l-1 3H10L9 4Z"/></svg></span><small>Themes</small></button>
          <button type="button"><span class="line-service-icon"><svg viewBox="0 0 24 24"><path d="M12 2.8 20 6v6c0 5-3.7 8.3-8 9.2-4.3-.9-8-4.2-8-9.2V6l8-3.2Z"/><path d="m12 7 1.4 2.9 3.1.4-2.3 2.2.6 3.1-2.8-1.5-2.8 1.5.6-3.1-2.3-2.2 3.1-.4L12 7Z"/></svg></span><small>Official<br>Accounts</small></button>
          <button type="button"><span class="line-service-icon"><svg viewBox="0 0 24 24"><path d="M7 8h10a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4Z"/><path d="M8 10v6M5 13h6M15 12h.1M18 12h.1M15 15h.1M18 15h.1"/></svg></span><small>LINE GAME</small></button>
        </div>
      </section>
      <section class="line-friends">
        <h2>Friends 3</h2>
        ${lineChats.map((chat) => `
          <button class="line-friend-row" type="button" data-action="line-chat" data-line-chat="${chat.id}">
            <span class="line-default-avatar" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 12a4.2 4.2 0 1 0 0-8.4A4.2 4.2 0 0 0 12 12Zm-7.5 8.4c0-3.5 3.4-6.3 7.5-6.3s7.5 2.8 7.5 6.3H4.5Z"/></svg>
            </span>
            <span>${escapeHTML(chat.name)}</span>
          </button>
        `).join("")}
      </section>
    </div>
    <nav class="line-bottom-nav" aria-label="LINE导航">
      <button class="is-active" type="button" data-action="home" aria-label="主页">
        <svg viewBox="0 0 24 24"><path d="M12 3 2.8 11h2.7v9h13V11h2.7L12 3Zm5.5 15h-11v-8.2l5.5-4.5 5.5 4.5V18Z"/></svg><span>Home</span>
      </button>
      <button type="button" aria-label="聊天">
        <svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v11h5v2l2.6-2H20V5H4Z"/></svg><span>Chats</span><b class="line-chat-badge">14</b>
      </button>
      <button type="button" aria-label="通话"><svg viewBox="0 0 24 24"><path d="M7.4 3.2a2.2 2.2 0 0 1 3 .5l1.7 2.2a2.2 2.2 0 0 1-.2 2.9l-1 .9c.9 1.7 2.3 3.1 4 4l.9-1a2.2 2.2 0 0 1 2.9-.2l2.2 1.7a2.2 2.2 0 0 1 .5 3l-1.1 1.5a4 4 0 0 1-4.3 1.5C10.8 18.5 5.5 13.2 3.8 8a4 4 0 0 1 1.5-4.3l1.5-1.1.6.6Z"/></svg><span>Calls</span>
      </button>
    </nav>
  </div>`;
}

function renderLineChat(id) {
  const chat = lineChats.find((item) => item.id === id);
  if (!chat) {
    renderLineHome();
    return;
  }
  setLineChatMode(true);
  appHost.innerHTML = `<div class="app-page line-chat-page">
    <header class="line-chat-header">
      <button class="icon-button" type="button" data-action="line-home" aria-label="返回 LINE 主页">${backIconSvg()}</button>
      <div><strong>${escapeHTML(chat.name)}</strong><span>朋友</span></div>
      <button class="icon-button" type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button class="icon-button" type="button" aria-label="通话">${lineActionIcon("phone")}</button>
      <button class="icon-button" type="button" aria-label="菜单">${menuIconSvg()}</button>
    </header>
    <div class="scroll-body line-chat-scroll"></div>
    <div class="line-composer" aria-hidden="true">
      <span>+</span>
      <span><svg viewBox="0 0 24 24"><path d="M6 7h12a2 2 0 0 1 2 2v8H4V9a2 2 0 0 1 2-2Zm2-2h8l1 2H7l1-2Zm2 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg></span>
      <span><svg viewBox="0 0 24 24"><path d="M3 5h18v14H3V5Zm2 2v8l4-4 3 3 2-2 3 3h2V7H5Z"/></svg></span>
      <em>Aa</em>
      <i><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 10h.1M16 10h.1M8 14c1.5 1 6.5 1 8 0"/></svg></i>
      <b><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Zm-1 12.2V19H8v2h8v-2h-3v-3.8A6 6 0 0 0 18 10h-2a4 4 0 0 1-8 0H6a6 6 0 0 0 5 5.2Z"/></svg></b>
    </div>
  </div>`;
  const scroll = appHost.querySelector(".line-chat-scroll");
  let previousSide = null;
  chat.messages.forEach((message) => {
    if (message.type === "date") {
      const date = document.createElement("div");
      date.className = "line-date";
      date.textContent = message.text;
      scroll.appendChild(date);
      previousSide = null;
      return;
    }
    const row = document.createElement("div");
    row.className = "line-message-row" + (message.from === "me" ? " is-me" : "") +
      (message.from === "them" && previousSide === "them" ? " is-continuation" : "");
    if (message.from === "them" && previousSide !== "them") {
      row.insertAdjacentHTML("beforeend", defaultAvatarMarkup("line-chat-avatar"));
    }
    const bubble = document.createElement("p");
    bubble.className = "line-message-bubble";
    bubble.textContent = message.text;
    row.appendChild(bubble);
    scroll.appendChild(row);
    previousSide = message.from;
  });
  scroll.scrollTop = scroll.scrollHeight;
}

function renderNaverSplash() {
  phoneScreen.dataset.appTheme = "light";
  appScreen.classList.add("naver-splash-mode");
  appHost.innerHTML = `<div class="naver-splash-page"><img src="${embeddedImage("naverSplash", "assets/naver-splash.png")}" alt="NAVER 启动画面"></div>`;
  window.setTimeout(() => {
    if (appHost.querySelector(".naver-splash-page")) {
      appScreen.classList.remove("naver-splash-mode");
      renderNaverHome();
    }
  }, 1000);
}

function renderNaverHome() {
  phoneScreen.dataset.appTheme = "light";
  appScreen.classList.remove("naver-splash-mode");
  appHost.innerHTML = `<div class="app-page naver-page">
    <header class="naver-topbar">
      <button class="naver-menu-button" type="button" aria-label="菜单">
        <svg viewBox="0 0 24 24"><path d="M3 5h18v2H3V5Zm0 6h18v2H3v-2Zm0 6h18v2H3v-2Z"/></svg>
      </button>
      <span class="naver-pay">pay</span>
      <button class="naver-bell" type="button" aria-label="通知">
        <svg viewBox="0 0 24 24"><path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5v4.2L3.4 17h17.2l-2.1-3.8V9A6.5 6.5 0 0 0 12 2.5Zm-2 16h4a2 2 0 0 1-4 0Z"/></svg>
      </button>
    </header>
    <div class="scroll-body naver-scroll">
      <button class="naver-search" type="button" data-action="naver-search">
        <strong>N</strong><span>搜索</span>
        <i aria-label="图片搜索">
          <svg viewBox="0 0 24 24"><path d="M4 6h4l1.5-2h5L16 6h4v14H4V6Zm8 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/></svg>
        </i>
        <em class="naver-ai">AI</em>
      </button>
      <section class="naver-health-card">
        <div class="naver-health-logo"><span>健康</span><i>✚</i></div>
        <p>我吃的药，彼此适合吗？</p>
        <b>›</b>
      </section>
      <section class="naver-info-grid">
        <div><strong>首尔 7.2°</strong><span>阴</span></div>
        <div><small>细颗粒物 <b>良好</b><br>超细颗粒物 <b>普通</b></small></div>
        <div><strong>1,327.50</strong><span>美元</span></div>
      </section>
      <div class="naver-gift-banner"><span>礼物</span><strong>圣诞精选礼物</strong><em>人气礼品合集！</em></div>
      <section class="naver-news-grid">
        <article class="naver-news-card">
          <img src="assets/news-barcelona.jpg" alt="巴塞罗那球员庆祝">
          <h2>为什么巴萨的球员让全世界着迷？</h2>
        </article>
        <button class="naver-news-card" type="button" data-action="naver-mma">
          <img src="assets/news-mma.jpg" alt="MMA红毯明星生图">
          <h2>直击现场：MMA年末庆典明星红毯新闻生图 你觉得谁赢了？</h2>
        </button>
      </section>
    </div>
    <nav class="naver-bottom-nav" aria-label="NAVER导航">
      <button type="button"><span class="nav-shop-mark">N</span>购物</button>
      <button type="button"><span class="nav-home-mark">N</span>首页</button>
      <button type="button"><span>▤</span>发现</button>
      <button type="button"><span>▷</span>视频</button>
      <button type="button" data-action="home"><span>●</span>我的</button>
    </nav>
  </div>`;
}

function renderNaverSearch() {
  const searches = [
    "辛拉面最好吃煮法",
    "在韩国不叫比自己大的人哥会怎么样",
    "EXO退伍时间",
    "使命召唤最全架枪点位",
    "为什么会梦到关系很好的哥哥",
    "喜欢男生",
    "如何长到180",
    "暗恋的人一直躲我怎么办",
    "Yusion cp",
  ];
  appHost.innerHTML = `<div class="app-page naver-search-page">
    <header class="naver-search-header">
      <button class="naver-search-back" type="button" data-action="naver-home" aria-label="返回">←</button>
      <div class="naver-search-field"><span>搜索或输入网址</span><b>${searchIconSvg()}</b></div>
    </header>
    <div class="scroll-body naver-search-results">
      <h1>搜索记录</h1>
      ${searches.map((text, index) => `
        ${index === 4
          ? `<button class="naver-search-row" type="button" data-action="naver-forum"><span>${escapeHTML(text)}</span><b>↗</b></button>`
          : `<div class="naver-search-row"><span>${escapeHTML(text)}</span><b>↗</b></div>`}
      `).join("")}
    </div>
    <footer class="naver-search-footer">
      <button type="button">取消</button>
      <span>麦克风</span><span>相机</span><span>位置</span>
    </footer>
  </div>`;
}

function renderNaverForum() {
  const comments = [
    "什么？两个人都是男生？？",
    "哇 我马上到达",
    "帖主的少男心事......",
    "是那种梦吗？？",
    "那你是喜欢他没跑了啊......",
    "恭喜世界上又多了一个gay",
  ];
  appHost.innerHTML = `<div class="app-page naver-forum-page">
    <header class="naver-forum-header">
      <button type="button" data-action="naver-search" aria-label="返回搜索">${backIconSvg()}</button>
      <strong>论坛</strong>
      <button type="button" aria-label="更多">${moreTabIconSvg()}</button>
    </header>
    <div class="scroll-body naver-forum-scroll">
      <article class="forum-post">
        <div class="forum-author">${defaultAvatarMarkup("forum-avatar")}<strong>楼主</strong><span>求助</span></div>
        <h1>为什么会梦到关系很好的哥哥</h1>
        <p>为什么会梦到关系很好的哥哥</p>
      </article>
      <h2 class="forum-replies-title">回帖区</h2>
      <div class="forum-replies">
        ${comments.map((comment, index) => `
          <div class="forum-reply">
            <span>${index + 1}楼</span>
            <p>${escapeHTML(comment)}</p>
            <b>赞 0</b>
          </div>
        `).join("")}
      </div>
    </div>
  </div>`;
}

function renderNaverArticle() {
  appHost.innerHTML = `<div class="app-page naver-article-page">
    <div class="naver-browser-bar">
      <span>blog.naver.com</span><button type="button" data-action="naver-home" aria-label="关闭">×</button>
    </div>
    <div class="naver-load-line"></div>
    <header class="naver-blog-header">
      <strong>blog</strong>
      <span><i></i>体育新闻</span>
      <button type="button" aria-label="添加">＋</button>
      <button type="button" data-action="naver-home" aria-label="菜单">≡</button>
    </header>
    <div class="scroll-body naver-article-scroll">
      <article class="naver-article">
        <span class="naver-kicker">KBO</span>
        <h1>直击现场：MMA年末庆典明星红毯新闻生图 你觉得谁赢了？</h1>
        <div class="naver-author">
          <img src="assets/news-mma.jpg" alt="">
          <span><strong>韩媒现场记者</strong><small>刚刚</small></span>
          <b>+ 关注</b>
        </div>
        <img class="naver-article-image" src="assets/news-mma.jpg" alt="MMA年末庆典明星红毯生图">
        <div class="naver-article-copy">
          <p>【韩媒现场记者报道】</p>
          <p>一年一度备受全球粉丝关注的MMA年末音乐庆典，于年末盛大拉开帷幕。作为歌谣界收官的顶级盛典，今年红毯汇聚了历代级豪华阵容，人气偶像、实力歌手、大势团体全员出席，以绝佳状态亮相现场，打造出年末最华丽的星光盛宴。</p>
          <p>不同于日常舞台的华丽张扬，本次MMA红毯造型更侧重年末温柔高级感。多位偶像以简约大气的穿搭凸显自身气质，原生镜头下零瑕疵的状态、流畅的面部线条、绝佳的比例体态，让现场媒体与粉丝连连惊叹，生图质感远超预期。</p>
          <p>年末盛典神仙打架名场面再度上演，全员高颜值在线输出，每一位都是红毯焦点。在无滤镜真实生图的对比之下，本届MMA红毯的视觉赢家，究竟花落谁家？</p>
          <p>欢迎粉丝与网友留言投票，选出你心中的本次红毯最佳颜值、最佳造型、最佳氛围感TOP1！</p>
        </div>
      </article>
      <section class="naver-comments">
        <h2>评论 <b>2</b></h2>
        <div class="naver-comment">
          ${defaultAvatarMarkup("comment-avatar")}
          <div><strong>网友</strong><p>元彬也太帅了......</p><span>刚刚</span></div>
        </div>
        <div class="naver-comment">
          ${defaultAvatarMarkup("comment-avatar")}
          <div><strong>网友</strong><p>那肯定是吴是温啊哈哈，这还用说吗？</p><span>刚刚</span></div>
          <button class="naver-like is-liked" type="button" aria-label="已点赞">
            <svg viewBox="0 0 24 24"><path d="M12 21s-8.5-5.2-8.5-11A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8.5 3c0 5.8-8.5 11-8.5 11Z"/></svg><b>已赞</b>
          </button>
        </div>
      </section>
    </div>
    <nav class="naver-article-nav">
      <button type="button">N</button><button type="button" data-action="naver-home">‹</button>
      <button type="button">›</button><button type="button">⌕</button><button type="button">↻</button><button type="button">≡</button>
    </nav>
  </div>`;
}

function papagoSpeakerSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3V9Zm12.3-1.3 1.4-1.4a7 7 0 0 1 0 9.4l-1.4-1.4a5 5 0 0 0 0-6.6Zm2.8-2.8L19.5 3.5a11 11 0 0 1 0 17l-1.4-1.4a9 9 0 0 0 0-14.2Z"/></svg>';
}

function papagoCopySvg() {
  return '<svg viewBox="0 0 24 24"><path d="M8 3h11v14H8V3Zm2 2v10h7V5h-7ZM5 7h2v12h8v2H5V7Z"/></svg>';
}

function renderPhotos() {
  phoneScreen.dataset.appTheme = "dark";
  const collection = photoCollections[activePhotoCollection];
  appHost.innerHTML = `<div class="gallery-v2-page">
    <header class="gallery-v2-header">
      <div class="gallery-v2-title-row">
        <div><h1>图库</h1><p>2026年12月20日</p></div>
        <span><button type="button" aria-label="筛选">≡</button><button type="button">选择</button></span>
      </div>
      <nav class="gallery-collection-tabs" aria-label="照片集">
        <button class="${activePhotoCollection === "main" ? "is-active" : ""}" type="button" data-action="photo-collection" data-collection="main">全部照片 <b>${photos.length}</b></button>
        <button class="${activePhotoCollection === "hidden" ? "is-active" : ""}" type="button" data-action="photo-collection" data-collection="hidden">禁止偷看 <b>${hiddenPhotos.length}</b></button>
      </nav>
    </header>
    <div class="gallery-v2-scroll">
      <div class="gallery-v2-grid">
        ${collection.photos.map((photo, index) => `<button type="button" data-action="view-photo" data-photo-index="${index}" data-collection="${activePhotoCollection}" aria-label="${escapeHTML(photo.title)}">
          <img src="${photo.thumb || photo.src}" alt="${escapeHTML(photo.title)}" loading="lazy" decoding="async">
          ${photo.type === "video" ? '<span class="gallery-video-badge" aria-hidden="true"><i></i></span>' : ""}
        </button>`).join("")}
      </div>
    </div>
    <nav class="gallery-v2-bottom" aria-label="图库导航">
      <button type="button" data-action="home" aria-label="返回主页">${homeIconSvg()}</button>
      <span>年</span><span>月</span><strong>全部</strong><span>搜索</span>
    </nav>
  </div>`;
}

let instagramCommentOpen = false;

function renderInstagramSplash() {
  phoneScreen.dataset.appTheme = "instagram-splash";
  appScreen.classList.add("instagram-splash-mode");
  appHost.innerHTML = `<div class="instagram-splash-page"><img src="${embeddedImage("instagramSplash", "assets/instagram/splash.jpg")}" alt="Instagram"></div>`;
  window.setTimeout(() => {
    if (appHost.querySelector(".instagram-splash-page")) {
      appScreen.classList.remove("instagram-splash-mode");
      renderInstagramHomeFeed();
    }
  }, 1000);
}

function renderInstagramHomeFeed() {
  phoneScreen.dataset.appTheme = "light";
  const feed = [
    { account: "self", post: instagramGridPosts[0] },
    { account: "sion", post: sionInstagramGridPosts[0] },
    { account: "self", post: instagramGridPosts[1] },
    { account: "sion", post: sionInstagramGridPosts[1] },
    { account: "self", post: instagramGridPosts[2] },
    { account: "sion", post: sionInstagramGridPosts[2] },
    { account: "self", post: instagramGridPosts[3] },
    { account: "sion", post: sionInstagramGridPosts[3] },
    { account: "self", post: instagramGridPosts[4] },
    { account: "sion", post: sionInstagramGridPosts[4] },
    { account: "self", post: instagramGridPosts[5] },
    { account: "sion", post: sionInstagramGridPosts[5] },
  ];
  appHost.innerHTML = `<div class="app-page instagram-feed-page">
    <header class="instagram-feed-topbar">
      <button type="button" aria-label="添加帖子">＋</button>
      <strong>Instagram</strong>
      <button type="button" aria-label="通知">
        <svg viewBox="0 0 24 24"><path d="M12 21s-8.5-5.2-8.5-11A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8.5 3c0 5.8-8.5 11-8.5 11Zm0-2.4 1.5-1c2.1-1.4 4.8-3.5 5.5-5.7L12 7.5l-7 4.4c.7 2.2 3.4 4.3 5.5 5.7l1.5 1Z"/></svg>
      </button>
    </header>
    <div class="scroll-body instagram-feed-scroll">
      <div class="instagram-stories" aria-label="快拍">
        <button class="instagram-story" type="button" data-action="instagram-profile">
          <span class="instagram-story-ring"><img src="assets/instagram/avatar.jpg" alt=""></span>
          <small>你的快拍</small>
        </button>
        ${instagramFollowing.map((person, index) => `
          <button class="instagram-story" type="button" ${index === 0 ? 'data-action="instagram-sion-profile"' : ""}>
            <span class="instagram-story-ring"><img src="${person.avatar}" alt=""></span>
            <small>${escapeHTML(person.name)}</small>
          </button>
        `).join("")}
      </div>
      <div class="instagram-feed">
        ${feed.map(({ account, post }) => {
          const isSion = account === "sion";
          const image = isSion ? post.image : post.images[0];
          const likes = isSion ? "用户yuuuuuuushi等5人赞了" : "用户sion_____5等5人赞了";
          const handle = isSion ? "oceanoh511" : "tokuno0405_uu";
          const avatar = isSion ? "assets/instagram/sion-avatar.jpg" : "assets/instagram/avatar.jpg";
          return `<article class="instagram-feed-card">
            <header>
              <img src="${avatar}" alt="">
              <span><strong>${handle}</strong><small>音频不可用</small></span>
              <button type="button" aria-label="更多">${menuIconSvg()}</button>
            </header>
            <button class="instagram-feed-image" type="button" data-action="instagram-feed-post" data-account="${account}" data-post-id="${post.id}">
              <img src="${image}" alt="${escapeHTML(post.alt)}" loading="lazy">
            </button>
            <div class="instagram-post-actions">
              <button class="${instagramLikedPosts.has(post.id) ? "is-liked" : ""}" type="button" data-action="instagram-feed-like" data-post-id="${post.id}">${instagramHeartIcon()}</button>
              <button type="button" data-action="instagram-feed-comments" data-account="${account}" data-post-id="${post.id}">${instagramCommentIcon()}</button>
              <button type="button" aria-label="分享"><svg viewBox="0 0 24 24"><path d="M22 2 2 9.5l7 2 2 7L22 2Z"/></svg></button>
              <button class="instagram-save" type="button" aria-label="收藏"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Zm2 2v12l4-2.7 4 2.7V5H8Z"/></svg></button>
            </div>
            <p class="instagram-likes">${likes}</p>
            <p class="instagram-caption"><strong>${handle}</strong>${post.caption ? " " + escapeHTML(post.caption) : ""}</p>
            <p class="instagram-post-time">刚刚</p>
          </article>`;
        }).join("")}
      </div>
    </div>
    <nav class="instagram-native-nav instagram-feed-nav" aria-label="Instagram导航">
      <button class="is-active" type="button" data-action="instagram-home" aria-label="主页"><svg viewBox="0 0 24 24"><path d="M12 3 3 11h2.5v9h13v-9H21L12 3Z"/></svg></button>
      <button type="button" aria-label="Reels"><svg viewBox="0 0 24 24"><path d="M4 3h16v18H4V3Zm2 2v14h12V5H6Zm3 2 6 5-6 5V7Z"/></svg></button>
      <button type="button" aria-label="私信"><svg viewBox="0 0 24 24"><path d="M22 2 2 9.5l7 2 2 7L22 2Z"/></svg><b></b></button>
      <button type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button type="button" data-action="instagram-profile" aria-label="个人主页"><img src="assets/instagram/avatar.jpg" alt=""></button>
    </nav>
  </div>`;
}

function instagramGridIcon() {
  return '<svg viewBox="0 0 24 24"><path d="M3 3h7v7H3V3Zm2 2v3h3V5H5Zm9-2h7v7h-7V3Zm2 2v3h3V5h-3ZM3 14h7v7H3v-7Zm2 2v3h3v-3H5Zm9-2h7v7h-7v-7Z"/></svg>';
}

function instagramHeartIcon() {
  return '<svg viewBox="0 0 24 24"><path d="M12 21s-8.5-5.2-8.5-11A4.8 4.8 0 0 1 12 7a4.8 4.8 0 0 1 8.5 3c0 5.8-8.5 11-8.5 11Zm0-2.4 1.5-1c2.1-1.4 4.8-3.5 5.5-5.7L12 7.5l-7 4.4c.7 2.2 3.4 4.3 5.5 5.7l1.5 1Z"/></svg>';
}

function instagramCommentIcon() {
  return '<svg viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v11h4.5L10 17.4V16h10V5H4Z"/></svg>';
}

function renderInstagramProfile() {
  phoneScreen.dataset.appTheme = "light";
  appScreen.classList.remove("instagram-splash-mode");
  instagramCommentOpen = false;
  appHost.innerHTML = `<div class="app-page instagram-profile-page">
    <header class="instagram-native-topbar">
      <button type="button" aria-label="添加帖子">＋</button>
      <div class="instagram-account-title">
        <svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1.5A1.5 1.5 0 0 1 20 11.5v8A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10H7Zm2 0h6V7a3 3 0 0 0-6 0v3Z"/></svg>
        <strong>tokuno0405_uu</strong><span>⌄</span><i></i>
      </div>
      <button type="button" data-action="home" aria-label="菜单">${menuIconSvg()}</button>
    </header>
    <div class="scroll-body instagram-profile-scroll">
      <section class="instagram-native-profile">
        <img src="assets/instagram/avatar.jpg" alt="yushi头像">
        <div class="instagram-native-stats">
          <div><strong>6</strong><span>帖子</span></div>
          <div><strong>5</strong><span>粉丝</span></div>
          <button class="instagram-stat-link" type="button" data-action="instagram-following"><strong>5</strong><span>关注</span></button>
        </div>
      </section>
      <section class="instagram-native-bio">
        <strong>yuuuuuuushi</strong>
        <p>me</p>
        <span class="instagram-private-badge">私密账号</span>
      </section>
      <button class="instagram-highlight-add" type="button">＋ 添加横幅</button>
      <div class="instagram-profile-actions">
        <button type="button">编辑主页</button>
        <button type="button">分享主页</button>
        <button type="button" aria-label="添加好友">${lineActionIcon("friend")}</button>
      </div>
      <div class="instagram-profile-tabs">
        <button class="is-active" type="button">${instagramGridIcon()}</button>
        <button type="button" aria-label="标签">${menTabTinySvg()}</button>
      </div>
      <div class="instagram-post-grid">
        ${instagramGridPosts.map((post) => `
          <button type="button" data-action="instagram-post" data-post-id="${post.id}">
            <img src="${post.images[0]}" alt="${escapeHTML(post.alt)}" loading="lazy">
          </button>
        `).join("")}
      </div>
    </div>
    <nav class="instagram-native-nav">
      <button type="button" data-action="instagram-home" aria-label="主页"><svg viewBox="0 0 24 24"><path d="M12 3 3 11h2.5v9h13v-9H21L12 3Z"/></svg></button>
      <button type="button" aria-label="Reels"><svg viewBox="0 0 24 24"><path d="M4 3h16v18H4V3Zm2 2v14h12V5H6Zm3 2 6 5-6 5V7Z"/></svg></button>
      <button type="button" aria-label="私信"><svg viewBox="0 0 24 24"><path d="M22 2 2 9.5l7 2 2 7L22 2Z"/></svg></button>
      <button type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button type="button" aria-label="个人主页"><img src="assets/instagram/avatar.jpg" alt=""></button>
    </nav>
  </div>`;
}

function menTabTinySvg() {
  return '<svg viewBox="0 0 24 24"><path d="M7 5h10a4 4 0 0 1 0 8H7a4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM7 15h10a4 4 0 0 1 0 8H7a4 4 0 0 1 0-8Zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg>';
}

function renderInstagramPost(postId, imageIndex = 0) {
  const post = instagramPosts.find((item) => item.id === postId);
  if (!post) {
    renderInstagramProfile();
    return;
  }
  instagramActiveAccount = "self";
  instagramCurrentPost = postId;
  instagramCurrentImage = Math.max(0, Math.min(post.images.length - 1, imageIndex));
  const liked = instagramLikedPosts.has(post.id);
  const backAction = instagramPostOrigin === "feed" ? "instagram-home" : "instagram-profile";
  appHost.innerHTML = `<div class="app-page instagram-post-page">
    <header class="instagram-post-topbar">
      <button type="button" data-action="${backAction}" aria-label="返回">${backIconSvg()}</button>
      <div><strong>帖子</strong><span>tokuno0405_uu</span></div>
      <button type="button" aria-label="收藏">
        <svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Zm2 2v12l4-2.7 4 2.7V5H8Z"/></svg>
      </button>
    </header>
    <div class="scroll-body instagram-post-scroll">
      <div class="instagram-post-author">
        <img src="assets/instagram/avatar.jpg" alt="">
        <strong>tokuno0405_uu</strong>
        <button type="button" aria-label="更多">${menuIconSvg()}</button>
      </div>
      <div class="instagram-post-media">
        <img src="${post.images[instagramCurrentImage]}" alt="${escapeHTML(post.alt)}">
        ${post.images.length > 1 ? `
          <button class="instagram-media-prev" type="button" data-action="instagram-prev-image" aria-label="上一张">‹</button>
          <button class="instagram-media-next" type="button" data-action="instagram-next-image" aria-label="下一张">›</button>
          <span class="instagram-media-count">${instagramCurrentImage + 1}/${post.images.length}</span>
        ` : ""}
      </div>
      ${post.images.length > 1 ? `<div class="instagram-carousel-dots">${post.images.map((_, index) => `<span class="${index === instagramCurrentImage ? "is-active" : ""}"></span>`).join("")}</div>` : ""}
      <div class="instagram-post-actions">
        <button class="${liked ? "is-liked" : ""}" type="button" data-action="instagram-like">${instagramHeartIcon()}</button>
        <button type="button" data-action="instagram-comments">${instagramCommentIcon()}</button>
        <button type="button" aria-label="分享">
          <svg viewBox="0 0 24 24"><path d="M22 2 2 9.5l7 2 2 7L22 2Z"/></svg>
        </button>
        <button class="instagram-save" type="button" aria-label="收藏">
          <svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Zm2 2v12l4-2.7 4 2.7V5H8Z"/></svg>
        </button>
      </div>
      <p class="instagram-likes">用户sion_____5等5人赞了</p>
      <p class="instagram-caption"><strong>tokuno0405_uu</strong> ${escapeHTML(post.caption)}</p>
      <button class="instagram-view-comments" type="button" data-action="instagram-comments">查看评论</button>
      <p class="instagram-post-time">刚刚</p>
    </div>
    ${instagramCommentOpen ? renderInstagramComments() : ""}
  </div>`;
}

function instagramCommentPackId(postId) {
  const [prefix, number] = postId.split("-");
  return `${prefix}-${String(7 - Number(number)).padStart(2, "0")}`;
}

function renderInstagramComments() {
  const commentPackId = instagramCommentPackId(instagramCurrentPost);
  const threads = instagramActiveAccount === "sion"
    ? sionInstagramCommentThreads[commentPackId]
    : instagramCommentThreads[commentPackId];
  const comments = threads || [];
  const total = comments.reduce((count, comment) => count + 1 + comment.replies.length, 0);
  const commentAvatar = (name) => {
    if (name === "Sion_____5") return '<img class="instagram-comment-avatar" src="assets/instagram/sion-avatar.jpg" alt="">';
    if (name === "Yuuuuuuushi") return '<img class="instagram-comment-avatar" src="assets/instagram/avatar.jpg" alt="">';
    const avatarByName = {
      "陸": "assets/instagram/friend-yuk.jpg",
      Ryoyroy: "assets/instagram/friend-ryoyroy.jpg",
      Dykim: "assets/instagram/friend-dykim.jpg",
      Sakufujinnagaya: "assets/instagram/friend-sakufujin.jpg",
    };
    return `<img class="instagram-comment-avatar" src="${avatarByName[name]}" alt="${escapeHTML(name)}头像">`;
  };
  return `<div class="instagram-comments-backdrop">
    <section class="instagram-comments-sheet" role="dialog" aria-modal="true" aria-label="评论">
      <div class="instagram-comments-handle"></div>
      <div class="instagram-comments-heading"><h2>评论 <b>${total}</b></h2><button type="button" data-action="instagram-close-comments" aria-label="关闭评论">×</button></div>
      <div class="instagram-comment-list">
        ${comments.map((comment) => `
          <article class="instagram-comment-thread">
            <div class="instagram-comment-line">
              ${commentAvatar(comment.user)}
              <div><strong>${escapeHTML(comment.user)}</strong><p>${escapeHTML(comment.text)}</p><span>刚刚</span></div>
            </div>
            ${comment.replies.map((reply) => `
              <div class="instagram-comment-line is-reply">
                ${commentAvatar(reply.user)}
                <div><strong>${escapeHTML(reply.user)}</strong><p>${escapeHTML(reply.text)}</p><span>回复 · 刚刚</span></div>
              </div>
            `).join("")}
          </article>
        `).join("")}
      </div>
      <div class="instagram-comment-entry"><span>添加评论...</span><b>GIF</b></div>
    </section>
  </div>`;
}

function renderInstagramFollowing() {
  appHost.innerHTML = `<div class="app-page instagram-following-page">
    <header class="instagram-follow-header">
      <button type="button" data-action="instagram-profile" aria-label="返回个人主页">${backIconSvg()}</button>
      <strong>关注</strong>
      <button type="button" aria-label="更多">${menuIconSvg()}</button>
    </header>
    <div class="instagram-follow-list">
      ${instagramFollowing.map((person, index) => `
        <button class="instagram-follow-row" type="button"
          ${index === 0 ? 'data-action="instagram-sion-profile"' : ""}>
          ${person.avatar
            ? `<img src="${person.avatar}" alt="${escapeHTML(person.name)}头像">`
            : defaultAvatarMarkup("instagram-follow-avatar")}
          <span><strong>${escapeHTML(person.name)}</strong>${person.handle ? `<small>${escapeHTML(person.handle)}</small>` : ""}</span>
        </button>
      `).join("")}
    </div>
  </div>`;
}

function renderInstagramSionProfile() {
  appHost.innerHTML = `<div class="app-page instagram-profile-page">
    <header class="instagram-native-topbar">
      <button type="button" data-action="instagram-following" aria-label="返回关注列表">${backIconSvg()}</button>
      <div class="instagram-account-title">
        <svg viewBox="0 0 24 24"><path d="M7 10V7a5 5 0 0 1 10 0v3h1.5A1.5 1.5 0 0 1 20 11.5v8A1.5 1.5 0 0 1 18.5 21h-13A1.5 1.5 0 0 1 4 19.5v-8A1.5 1.5 0 0 1 5.5 10H7Zm2 0h6V7a3 3 0 0 0-6 0v3Z"/></svg>
        <strong>oceanoh511</strong><span>⌄</span>
      </div>
      <button type="button" aria-label="菜单">${menuIconSvg()}</button>
    </header>
    <div class="scroll-body instagram-profile-scroll">
      <section class="instagram-native-profile">
        <img src="assets/instagram/sion-avatar.jpg" alt="吴是温头像">
        <div class="instagram-native-stats">
          <div><strong>6</strong><span>帖子</span></div>
          <div><strong>5</strong><span>粉丝</span></div>
          <div><strong>5</strong><span>关注</span></div>
        </div>
      </section>
      <section class="instagram-native-bio">
        <strong>Sion_____5</strong>
        <p>Mokpoboyy</p>
        <span class="instagram-private-badge">私密账号</span>
      </section>
      <button class="instagram-highlight-add" type="button">＋ 添加横幅</button>
      <div class="instagram-profile-actions">
        <button type="button">编辑主页</button>
        <button type="button">分享主页</button>
        <button type="button" aria-label="添加好友">${lineActionIcon("friend")}</button>
      </div>
      <div class="instagram-profile-tabs">
        <button class="is-active" type="button">${instagramGridIcon()}</button>
        <button type="button" aria-label="标签">${menTabTinySvg()}</button>
      </div>
      <div class="instagram-post-grid">
        ${sionInstagramGridPosts.map((post) => `
          <button type="button" data-action="instagram-sion-post" data-post-id="${post.id}">
            <img src="${post.image}" alt="${escapeHTML(post.alt)}" loading="lazy">
          </button>
        `).join("")}
      </div>
    </div>
    <nav class="instagram-native-nav">
      <button type="button" data-action="instagram-home" aria-label="主页"><svg viewBox="0 0 24 24"><path d="M12 3 3 11h2.5v9h13v-9H21L12 3Z"/></svg></button>
      <button type="button" aria-label="Reels"><svg viewBox="0 0 24 24"><path d="M4 3h16v18H4V3Zm2 2v14h12V5H6Zm3 2 6 5-6 5V7Z"/></svg></button>
      <button type="button" aria-label="私信"><svg viewBox="0 0 24 24"><path d="M22 2 2 9.5l7 2 2 7L22 2Z"/></svg></button>
      <button type="button" aria-label="搜索">${searchIconSvg()}</button>
      <button type="button" aria-label="个人主页"><img src="assets/instagram/sion-avatar.jpg" alt=""></button>
    </nav>
  </div>`;
}

function renderInstagramSionPost(postId) {
  const post = sionInstagramPosts.find((item) => item.id === postId);
  if (!post) {
    renderInstagramSionProfile();
    return;
  }
  instagramActiveAccount = "sion";
  instagramCurrentPost = post.id;
  const liked = instagramLikedPosts.has(post.id);
  const backAction = instagramPostOrigin === "feed" ? "instagram-home" : "instagram-sion-profile";
  appHost.innerHTML = `<div class="app-page instagram-post-page">
    <header class="instagram-post-topbar">
      <button type="button" data-action="${backAction}" aria-label="返回">${backIconSvg()}</button>
      <div><strong>帖子</strong><span>oceanoh511</span></div>
      <button type="button" aria-label="收藏">
        <svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Zm2 2v12l4-2.7 4 2.7V5H8Z"/></svg>
      </button>
    </header>
    <div class="scroll-body instagram-post-scroll">
      <div class="instagram-post-author">
        <img src="assets/instagram/sion-avatar.jpg" alt="">
        <strong>oceanoh511</strong>
        <button type="button" aria-label="更多">${menuIconSvg()}</button>
      </div>
      <div class="instagram-post-media">
        <img src="${post.image}" alt="${escapeHTML(post.alt)}">
      </div>
      <div class="instagram-post-actions">
        <button class="${liked ? "is-liked" : ""}" type="button" data-action="instagram-like">${instagramHeartIcon()}</button>
        <button type="button" data-action="instagram-comments">${instagramCommentIcon()}</button>
        <button type="button" aria-label="分享"><svg viewBox="0 0 24 24"><path d="M22 2 2 9.5l7 2 2 7L22 2Z"/></svg></button>
        <button class="instagram-save" type="button" aria-label="收藏"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4V3Zm2 2v12l4-2.7 4 2.7V5H8Z"/></svg></button>
      </div>
      <p class="instagram-likes">用户yuuuuuuushi等5人赞了</p>
      <p class="instagram-caption"><strong>oceanoh511</strong>${post.caption ? " " + escapeHTML(post.caption) : ""}</p>
      <button class="instagram-view-comments" type="button" data-action="instagram-comments">查看评论</button>
      <p class="instagram-post-time">刚刚</p>
    </div>
    ${instagramCommentOpen ? renderInstagramComments() : ""}
  </div>`;
}

function renderCurrentInstagramPost() {
  if (instagramActiveAccount === "sion") renderInstagramSionPost(instagramCurrentPost);
  else renderInstagramPost(instagramCurrentPost, instagramCurrentImage);
}

function formatMediaTime(seconds) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${String(Math.floor(safeSeconds / 60)).padStart(2, "0")}:${String(safeSeconds % 60).padStart(2, "0")}`;
}

function subtitleAt(subtitles, time) {
  return subtitles.find((item) => time >= item.start && time < item.end) || subtitles[subtitles.length - 1];
}

function stopAllMedia() {
  for (const audio of [confessionAudio, promiseAudio]) {
    if (!audio) continue;
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {}
  }
  document.querySelectorAll(".voice-bubble.is-playing").forEach((button) => {
    button.classList.remove("is-playing");
  });
  document.querySelectorAll(".call-pause-button.is-playing").forEach((button) => {
    button.classList.remove("is-playing");
  });
  if (wuCallAudio) {
    wuCallAudio.pause();
    try {
      wuCallAudio.currentTime = 0;
    } catch {}
  }
  if (youtubeDetailVideo) {
    youtubeDetailVideo.pause();
    try {
      youtubeDetailVideo.currentTime = 0;
    } catch {}
  }
  stopOverwatchVideo();
}

function playPromiseMessage() {
  if (!promiseAudio) {
    promiseAudio = new Audio("assets/promise.mp3");
    promiseAudio.preload = "auto";
    promiseAudio.addEventListener("timeupdate", () => {
      const subtitle = subtitleAt(promiseSubtitles, promiseAudio.currentTime).text;
      document.querySelectorAll('[data-voice-caption="promise"]').forEach((node) => {
        node.textContent = subtitle;
        node.hidden = false;
      });
    });
    promiseAudio.addEventListener("play", () => {
      document.querySelectorAll('[data-action="play-promise"]').forEach((button) => button.classList.add("is-playing"));
      document.querySelectorAll('[data-voice-caption="promise"]').forEach((node) => {
        node.hidden = false;
      });
    });
    promiseAudio.addEventListener("pause", () => {
      document.querySelectorAll('[data-action="play-promise"]').forEach((button) => button.classList.remove("is-playing"));
    });
    promiseAudio.addEventListener("ended", () => {
      document.querySelectorAll('[data-action="play-promise"]').forEach((button) => button.classList.remove("is-playing"));
      document.querySelectorAll('[data-voice-caption="promise"]').forEach((node) => {
        node.textContent = promiseSubtitles[promiseSubtitles.length - 1].text;
        node.hidden = false;
      });
    });
  }

  if (promiseAudio.paused) {
    if (promiseAudio.ended) promiseAudio.currentTime = 0;
    promiseAudio.play().catch(() => {});
  } else {
    promiseAudio.pause();
  }
}

function renderConfessionCall() {
  stopAllMedia();
  phoneScreen.dataset.appTheme = "dark";
  appHost.innerHTML = `<div class="video-call-page">
    <header class="video-call-topbar">
      <button class="icon-button" type="button" data-action="close-confession" aria-label="返回聊天">${backIconSvg()}</button>
      <strong>视频通话</strong>
      <span class="call-elapsed" id="confessionElapsed">00:00</span>
    </header>
    <div class="video-call-stack">
      <section class="video-call-panel">
        <img src="assets/wu-avatar.jpg" alt="吴是温">
      </section>
      <section class="video-call-panel">
        <img src="assets/owner-avatar.jpg" alt="得能勇志">
        <div class="call-subtitle-card" id="confessionSubtitle" aria-live="polite">${escapeHTML(confessionSubtitles[0].text)}</div>
      </section>
    </div>
    <div class="video-call-bottom">
      <div class="call-audio-progress" aria-hidden="true"><span id="confessionProgress"></span></div>
      <div class="video-call-controls">
        <button class="call-pause-button" id="confessionPause" type="button" aria-label="暂停音频"></button>
        <button class="call-hangup-button" type="button" data-action="close-confession" aria-label="结束通话">${hangupSvg()}</button>
        <span class="call-control-spacer"></span>
      </div>
    </div>
  </div>`;

  confessionAudio = new Audio("assets/confession.mp3");
  confessionAudio.preload = "auto";
  const subtitle = document.getElementById("confessionSubtitle");
  const elapsed = document.getElementById("confessionElapsed");
  const progress = document.getElementById("confessionProgress");
  const pauseButton = document.getElementById("confessionPause");

  const update = () => {
    subtitle.textContent = subtitleAt(confessionSubtitles, confessionAudio.currentTime).text;
    elapsed.textContent = formatMediaTime(confessionAudio.currentTime);
    const duration = confessionAudio.duration || 26.028;
    progress.style.width = `${Math.min(100, (confessionAudio.currentTime / duration) * 100)}%`;
  };

  confessionAudio.addEventListener("timeupdate", update);
  confessionAudio.addEventListener("play", () => {
    pauseButton.classList.add("is-playing");
    pauseButton.setAttribute("aria-label", "暂停音频");
  });
  confessionAudio.addEventListener("pause", () => {
    pauseButton.classList.remove("is-playing");
    pauseButton.setAttribute("aria-label", "播放音频");
  });
  confessionAudio.addEventListener("ended", () => {
    pauseButton.classList.remove("is-playing");
    elapsed.textContent = "已结束";
  });
  pauseButton.addEventListener("click", () => {
    if (confessionAudio.paused) confessionAudio.play().catch(() => {});
    else confessionAudio.pause();
  });

  update();
  confessionAudio.play().catch(() => {});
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

function renderWeather() {
  phoneScreen.dataset.appTheme = "dark";
  const now = new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
  const cities = [
    { name: "首尔", tag: "我的位置 · 家", temp: 18, condition: "多云", high: 21, low: 15 },
    { name: "东京", tag: now, temp: 17, condition: "晴间多云", high: 20, low: 13 },
    { name: "木浦", tag: now, temp: 16, condition: "多云", high: 19, low: 12 },
  ];
  appHost.innerHTML = `<div class="weather-page">
    <header class="weather-header"><h1>天气</h1><button type="button" aria-label="更多">···</button></header>
    <div class="weather-city-list">
      ${cities.map((city) => `<article class="weather-city-card">
        <div class="weather-city-main">
          <div><h2>${city.name}</h2><p>${city.tag}</p></div>
          <strong>${city.temp}°</strong>
        </div>
        <div class="weather-city-footer"><span>${city.condition}</span><span>最高 ${city.high}°　最低 ${city.low}°</span></div>
      </article>`).join("")}
    </div>
    <p class="weather-source">进一步了解天气数据和地图数据</p>
    <div class="weather-search"><span>搜索城市或机场</span><i>搜</i></div>
  </div>`;
}

const calendarEvents = {
  "2026-12-05": { short: "和哥哥约会", title: "和哥哥约会", detail: "21:00 - 22:00" },
  "2026-12-12": { short: "双人舞开场", title: "和哥哥双人舞开场", detail: "今晚一起登台" },
  "2026-12-15": { short: "约会播出", title: "约会播出", detail: "穿着哥买的睡衣一起看" },
  "2026-12-25": { short: "圣诞节", title: "圣诞节", detail: "圣诞约会gogo" },
};

function renderCalendar() {
  phoneScreen.dataset.appTheme = "light";
  const offset = 2;
  const days = Array.from({ length: 31 }, (_, index) => {
    const day = index + 1;
    const key = `2026-12-${String(day).padStart(2, "0")}`;
    const event = calendarEvents[key];
    return `<button class="calendar-day ${event ? "has-event" : ""}" type="button" ${event ? `data-action="calendar-day" data-date="${key}"` : "disabled"}>
      <strong>${day}</strong>${event ? `<i></i><span>${event.short}</span>` : ""}
    </button>`;
  }).join("");
  appHost.innerHTML = `<div class="calendar-page">
    <header class="calendar-header">
      <button class="calendar-year-pill" type="button">‹ 2026年</button>
      <span class="calendar-tools"><i>≡</i><i>搜索</i><i>＋</i></span>
    </header>
    <h1>十二月</h1>
    <div class="calendar-weekdays"><span>日</span><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span></div>
    <div class="calendar-grid">${`<span class="calendar-empty"></span>`.repeat(offset)}${days}</div>
    <div class="calendar-bottom"><button type="button" data-action="calendar-today">今天</button><span>月视图 · 2026</span></div>
  </div>`;
}

function renderCalendarDay(dateKey) {
  const event = calendarEvents[dateKey] || calendarEvents["2026-12-05"];
  const safeDate = calendarEvents[dateKey] ? dateKey : "2026-12-05";
  const [year, month, day] = safeDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  const weekStart = new Date(year, month - 1, day - date.getDay());
  const week = Array.from({ length: 7 }, (_, index) => {
    const current = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + index);
    const isSelected = current.getFullYear() === year && current.getMonth() === month - 1 && current.getDate() === day;
    return `<span class="${isSelected ? "is-selected" : ""}"><strong>${current.getDate()}</strong><small>${["日", "一", "二", "三", "四", "五", "六"][index]}</small></span>`;
  }).join("");
  const hours = ["14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "00:00"];
  appHost.innerHTML = `<div class="calendar-day-page">
    <header class="calendar-header">
      <button class="calendar-year-pill" type="button" data-action="calendar-today">‹ 十二月</button>
      <span class="calendar-tools"><i>≡</i><i>搜索</i><i>＋</i></span>
    </header>
    <div class="calendar-week-strip">${week}</div>
    <div class="calendar-selected-heading"><h1>${year}年${month}月${day}日 - ${weekdays[date.getDay()]}</h1><p>${event.title}</p></div>
    <div class="calendar-timeline">
      ${hours.map((hour) => `<div class="calendar-hour"><span>${hour}</span><i></i></div>${hour === "21:00" ? `<article class="calendar-event-card"><strong>${event.title}</strong><span>${event.detail}</span></article>` : ""}`).join("")}
    </div>
    <div class="calendar-bottom"><button type="button" data-action="calendar-today">今天</button><span>日视图</span></div>
  </div>`;
}

const baeminOrders = [
  { id: "mega", name: "Mega咖啡", mark: "M", color: "#f4cf27", date: "12月18日", items: ["冰美式", "桃子冰茶"] },
  { id: "ringo", name: "Ringo咖啡｜甜品", mark: "R", color: "#ec6e76", date: "12月15日", items: ["草莓蛋白霜卷 × 2"] },
  { id: "bhc", name: "BHC炸鸡", mark: "BHC", color: "#d94a32", date: "12月12日", items: ["蒜香味炸鸡", "芝士球"] },
  { id: "cu", name: "CU便利店", mark: "CU", color: "#7b55b6", date: "12月8日", items: ["农心牌辛拉面 × 2", "三养火鸡面 × 2"] },
  { id: "gongcha", name: "贡茶", mark: "贡", color: "#4b3830", date: "12月5日", items: ["黑糖珍珠奶茶"] },
];

function renderBaeminHome() {
  phoneScreen.dataset.appTheme = "light";
  const primaryCategories = [
    ["中餐", `<svg viewBox="0 0 48 48"><ellipse cx="24" cy="24" rx="19" ry="13" fill="#e8d3b5"/><path d="M8 23c4-8 28-8 32 0-3 10-29 10-32 0Z" fill="#f3e6d3"/><path d="M13 18c7 4 15 4 22 0" fill="none" stroke="#7b4a2d" stroke-width="4"/><path d="m16 17 19-8M11 22l27-14" stroke="#6b4a2c" stroke-width="2"/></svg>`],
    ["咖啡", `<svg viewBox="0 0 48 48"><path d="M13 12h25l-4 27H17l-4-27Z" fill="#d8ad7e"/><path d="M16 17h20l-3 19H18l-2-19Z" fill="#7a4a31"/><path d="M21 12 30 4" stroke="#8b6044" stroke-width="3"/></svg>`],
    ["鸡肉", `<svg viewBox="0 0 48 48"><path d="M17 14c8-9 22-2 19 9-4 3-7 7-9 13-4 6-12 3-10-5 1-5-4-8 0-17Z" fill="#d99735"/><path d="m35 34 7 5" stroke="#f0e3ce" stroke-width="5" stroke-linecap="round"/></svg>`],
    ["炖汤", `<svg viewBox="0 0 48 48"><ellipse cx="24" cy="26" rx="18" ry="13" fill="#482b23"/><ellipse cx="24" cy="23" rx="14" ry="9" fill="#bf5438"/><circle cx="19" cy="22" r="3" fill="#f0cf6f"/><circle cx="29" cy="25" r="3" fill="#d8d3a3"/></svg>`],
    ["快餐", `<svg viewBox="0 0 48 48"><path d="M10 21c2-10 26-10 28 0H10Z" fill="#e4a238"/><rect x="9" y="22" width="30" height="6" rx="3" fill="#5b8b40"/><rect x="10" y="29" width="28" height="8" rx="4" fill="#d98f3b"/></svg>`],
  ];
  const promoCategories = [
    ["Discount", "8000韩元", "#f4d842"],
    ["薄荷星", "星", "#47cabb"],
    ["一碗", "一碗", "#8b86db"],
    ["自取", "取", "#60c7bb"],
    ["披萨", "披萨", "#df3f3e"],
  ];
  appHost.innerHTML = `<div class="baemin-page baemin-home-page baemin-home-v3">
    <div class="baemin-hero-v3">
      <div class="baemin-search-v3"><span>今天想吃点什么？</span><i>搜</i></div>
      <div class="baemin-promo-v3">
        <h1>Baemin Club 开始！<br>现在领取吧</h1>
        <button type="button" data-action="baemin-orders">查看优惠 ›</button>
        <div class="baemin-club-art" aria-hidden="true">
          <span class="baemin-card-shape"><i>＊</i></span>
          <svg viewBox="0 0 70 80"><path d="M27 34c-11-5-15-17-7-23 5-3 10 1 12 8 1-14 13-16 17-6 3 8-2 17-7 23 11 2 19 13 15 27-5 19-38 19-43 0-3-11 2-25 13-29Z" fill="#fff"/><circle cx="27" cy="35" r="2" fill="#65c8c2"/><circle cx="43" cy="35" r="2" fill="#65c8c2"/></svg>
        </div>
      </div>
    </div>
    <div class="baemin-sheet-v3">
      <div class="baemin-season-pill">秋夕特惠</div>
      <nav class="baemin-category-tabs baemin-category-tabs-v3">
        <button class="is-active" type="button">外卖</button><button type="button">自取</button><button type="button">购物</button><button type="button">送礼</button><button type="button">查看全部优惠</button>
      </nav>
      <div class="baemin-primary-grid">
        ${primaryCategories.map(([label, svg]) => `<button type="button"><i>${svg}</i><span>${label}</span></button>`).join("")}
      </div>
      <div class="baemin-promo-grid">
        ${promoCategories.map(([label, text, color]) => `<button type="button"><i style="background:${color}">${text}</i><span>${label}</span></button>`).join("")}
      </div>
      <button class="baemin-more-v3" type="button" data-action="baemin-orders">在外卖中查看更多 ›</button>
      <div class="baemin-store-v3">
        ${[["B Mart","#45c9bb","配送费0元"],["CU","#7b53b3","配送费优惠"],["GS25","#3976d2",""],["E-mart","#ebc62d","最高7千韩元"],["秋夕礼物","#e7bfa1",""]].map(([name,color,badge]) => `<span>${badge ? `<em>${badge}</em>` : ""}<i style="background:${color}">${name.slice(0,1)}</i><small>${name}</small></span>`).join("")}
      </div>
      <button class="baemin-countdown-v3" type="button" data-action="baemin-orders">
        <span>再过15分钟，5,000韩元优惠将消失</span><b>01:21</b><i>×</i>
      </button>
    </div>
    <nav class="baemin-bottom-nav baemin-bottom-v3">
      <button class="is-active" type="button"><span>首</span><small>首页</small></button>
      <button type="button"><span>鲜</span><small>生鲜购物</small></button>
      <button type="button"><span>藏</span><small>收藏</small></button>
      <button type="button" data-action="baemin-orders"><span>单</span><small>订单记录</small></button>
      <button type="button"><span>我</span><small>我的Baemin</small></button>
    </nav>
  </div>`;
}

function renderBaeminOrders() {
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="baemin-page baemin-orders-page">
    <header class="baemin-orders-header"><button type="button" data-action="baemin-home">‹</button><h1>订单历史</h1><span>购物车</span></header>
    <div class="baemin-order-tabs"><strong>外卖·自取</strong><span>购物</span></div>
    <div class="baemin-filters"><span>搜索</span><span>查询期间⌄</span><span>订单状态·信息⌄</span></div>
    <div class="baemin-order-list">
      ${baeminOrders.map((order) => `<button class="baemin-order-card" type="button" data-action="baemin-order" data-order-id="${order.id}">
        <div class="baemin-order-top"><i style="background:${order.color}">${order.mark}</i><span><strong>${order.name}</strong><small>${order.date}</small></span><em>订单详情</em></div>
        <p>${order.items.join(" · ")}</p>
        <div class="baemin-order-status"><span>订单已完成</span><b>查看详情 ›</b></div>
      </button>`).join("")}
    </div>
  </div>`;
}

function renderBaeminOrderDetail(orderId) {
  const order = baeminOrders.find((item) => item.id === orderId) || baeminOrders[0];
  appHost.innerHTML = `<div class="baemin-page baemin-order-detail">
    <header class="baemin-orders-header"><button type="button" data-action="baemin-orders">‹</button><h1>订单详情</h1><span></span></header>
    <div class="baemin-detail-card">
      <i style="background:${order.color}">${order.mark}</i>
      <h2>${order.name}</h2>
      <p>${order.date} · 订单已完成</p>
      <ul>${order.items.map((item) => `<li><span>${item}</span><em>已购买</em></li>`).join("")}</ul>
      <button type="button" data-action="baemin-orders">返回订单历史</button>
    </div>
  </div>`;
}

const smsConversations = [
  {
    id: "sion",
    name: "吴是温",
    subtitle: "sion",
    avatar: "assets/wu-avatar.jpg",
    time: "刚刚",
    preview: "哥真的知道了。为了赔罪，给ushi点了好吃的东西~",
  },
  {
    id: "delivery",
    name: "外卖信息",
    subtitle: "外卖",
    avatar: "",
    time: "昨天",
    preview: "您好~他人为您下单的【贡茶】黑糖波波奶茶和麻辣香锅已送达指定地点，请尽快取餐~",
  },
  {
    id: "cj",
    name: "CJ大韩通运",
    subtitle: "快递",
    avatar: "",
    time: "近期",
    preview: "您的网购包裹已送达。快递员已将包裹放在指定位置，请及时确认。",
  },
  {
    id: "sk",
    name: "SK电信",
    subtitle: "通信",
    avatar: "",
    time: "近期",
    preview: "尊敬的客户，您的手机话费即将到期，请尽快完成缴费。",
  },
  {
    id: "musinsa",
    name: "MUSINSA",
    subtitle: "购物",
    avatar: "",
    time: "近期",
    preview: "您购物车里的商品还未结算。优惠即将结束，请尽快确认并完成购买。",
  },
  {
    id: "nonfiction",
    name: "NONFICTION",
    subtitle: "购物",
    avatar: "",
    time: "近期",
    preview: "您浏览的商品“foget me not”已下单成功，感谢您的光临。",
  },
  {
    id: "chrome-hearts",
    name: "Chrome Hearts Official",
    subtitle: "购物",
    avatar: "",
    time: "近期",
    preview: "感谢您下单商品“BOXER BRIEF-SHORTS”，请确认地址无误。",
  },
];

const smsMessagesByConversation = {
  sion: [
    { from: "sion", text: "ushi啊" },
    { from: "sion", text: "u酱~" },
    { from: "sion", text: "哥真的知道错了......" },
    { from: "sion", text: "把哥kkt加回来好不好" },
    { from: "sion", text: "不能找ushi聊天好无聊啊" },
    { from: "yushi", text: "无聊吗？" },
    { from: "yushi", text: "哥的好弟弟不是很多吗" },
    { from: "sion", text: "怎么回事啊" },
    { from: "sion", text: "我们ushi" },
    { from: "sion", text: "吃醋了？" },
    { from: "yushi", text: "我才没有" },
    { from: "yushi", text: "哥继续每天抱着你的betty和chichi就好了" },
    { from: "sion", text: "这不就是吃醋了嘛" },
    { from: "sion", text: "哎呀" },
    { from: "sion", text: "我们ushi真可爱" },
    { from: "yushi", text: "哥就只会笑话我" },
    { from: "sion", text: "好啦" },
    { from: "sion", text: "他们是忙内嘛" },
    { from: "sion", text: "男朋友不是只有你一个人吗" },
    { from: "yushi", text: "总之下次我吃醋的话哥哥要先哄我" },
    { from: "yushi", text: "不要说一些别计较之类的让人火大的话" },
    { from: "yushi", text: "哥这样发火的话我也委屈，不要理哥了" },
    { from: "sion", text: "哥真的知道了" },
    { from: "sion", text: "为了赔罪，给ushi点了好吃的东西~" },
    { from: "sion", text: "快去吃吧！" },
  ],
  delivery: [
    {
      from: "delivery",
      text: "您好~他人为您下单的【贡茶】黑糖波波奶茶和麻辣香锅已送达指定地点，请尽快取餐~",
    },
  ],
  cj: [
    {
      from: "cj",
      text: "您的网购包裹已送达。快递员已将包裹放在指定位置，请及时确认。如有问题，请联系快递员。",
    },
  ],
  sk: [
    {
      from: "sk",
      text: "尊敬的客户，您的手机话费即将到期，请尽快完成缴费，以免影响正常使用。",
    },
  ],
  musinsa: [
    {
      from: "musinsa",
      text: "您购物车里的商品还未结算。优惠即将结束，喜欢的单品可能售罄，请尽快确认并完成购买。",
    },
  ],
  nonfiction: [
    {
      from: "nonfiction",
      text: "NONFICTION官网提醒您，您浏览的商品“foget me not”已下单成功，感谢您的光临，我们会尽快为您发货~",
    },
  ],
  "chrome-hearts": [
    {
      from: "chrome-hearts",
      text: "感谢您下单商品“BOXER BRIEF-SHORTS”，请确认地址无误。",
    },
  ],
};

let smsCurrentConversation = null;

function smsAvatar(conversation) {
  if (conversation.avatar) {
    return `<img class="sms-avatar" src="${conversation.avatar}" alt="${escapeHTML(conversation.name)}头像">`;
  }
  return `<span class="sms-avatar is-default" aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg>
  </span>`;
}

function smsChevronSvg() {
  return '<svg viewBox="0 0 24 24"><path d="m9 4.7 7.3 7.3L9 19.3l-1.4-1.4 5.9-5.9-5.9-5.9L9 4.7Z"/></svg>';
}

function smsBackSvg() {
  return '<svg viewBox="0 0 24 24"><path d="m15.4 4.6-7.4 7.4 7.4 7.4-1.4 1.4L5.2 12 14 3.2l1.4 1.4Z"/></svg>';
}

function smsComposeSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M4.2 17.6 16.9 4.9l2.2 2.2L6.4 19.8 3 21l.8-3.4h.4Zm12.7-12.7L18.8 3l2.2 2.2-1.9 1.9-2.2-2.2Z"/></svg>';
}

function smsAudioSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M4 9h3v6H4V9Zm4-3h3v12H8V6Zm4 5h3v2h-3v-2Zm4-5h3v12h-3V6Zm4 3h3v6h-3V9Z"/></svg>';
}

function renderMessagesList() {
  smsCurrentConversation = null;
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="sms-page sms-list-page">
    <header class="sms-list-header">
      <div class="sms-list-controls">
        <button class="sms-edit-button" type="button">编辑</button>
        <button class="sms-menu-button" type="button" aria-label="更多">
          <svg viewBox="0 0 24 24"><path d="M4 6h16v2H4V6Zm3 5h10v2H7v-2Zm-3 5h16v2H4v-2Z"/></svg>
        </button>
      </div>
      <h1>信息</h1>
    </header>
    <div class="sms-list-scroll">
      ${smsConversations.map((conversation) => `<button class="sms-conversation-row" type="button" data-action="open-sms" data-sms-id="${conversation.id}">
        ${smsAvatar(conversation)}
        <span class="sms-conversation-copy">
          <span class="sms-conversation-heading">
            <strong>${escapeHTML(conversation.name)}</strong>
            <time>${escapeHTML(conversation.time)}</time>
          </span>
          <small>${escapeHTML(conversation.preview)}</small>
        </span>
        <span class="sms-row-chevron">${smsChevronSvg()}</span>
      </button>`).join("")}
    </div>
    <div class="sms-bottom-bar">
      <button class="sms-search-pill" type="button">
        ${searchIconSvg()}<span>搜索</span>
      </button>
      <button class="sms-compose-button" type="button" aria-label="新信息">${smsComposeSvg()}</button>
    </div>
  </div>`;
}

function renderSmsConversation() {
  const conversation = smsConversations.find((item) => item.id === smsCurrentConversation) || smsConversations[0];
  const messages = smsMessagesByConversation[conversation.id] || [];
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="sms-page sms-conversation-page">
    <header class="sms-chat-header">
      <button class="sms-back-button" type="button" data-action="sms-back" aria-label="返回信息列表">
        ${smsBackSvg()}<span>信息</span>
      </button>
      <div class="sms-chat-contact">
        ${smsAvatar(conversation)}
        <strong>${escapeHTML(conversation.name)}</strong>
        <span>${smsChevronSvg()}</span>
      </div>
      <button class="sms-video-button" type="button" aria-label="视频通话">
        <svg viewBox="0 0 24 24"><path d="M3.5 6.5h10.5v11H3.5v-11Zm2 2v7h6.5v-7H5.5Zm10.5 1.4 4.5-2.3v8.8l-4.5-2.3v-4.2Z"/></svg>
      </button>
    </header>
    <div class="sms-chat-scroll">
      <div class="sms-message-list">
        ${messages.map((message, index) => {
          const next = messages[index + 1];
          const showTail = !next || next.from !== message.from;
          const side = message.from === "yushi" ? "outgoing" : "incoming";
          return `<div class="sms-message-row ${side}">
            <span class="sms-bubble ${showTail ? "has-tail" : ""}">${escapeHTML(message.text)}</span>
          </div>`;
        }).join("")}
      </div>
    </div>
    <div class="sms-composer" aria-label="信息输入栏（仅作展示）">
      <span class="sms-plus-button">
        <svg viewBox="0 0 24 24"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4Z"/></svg>
      </span>
      <span class="sms-composer-field">iMessage信息</span>
      <span class="sms-composer-audio">${smsAudioSvg()}</span>
    </div>
  </div>`;
  const scroll = appHost.querySelector(".sms-chat-scroll");
  if (scroll) scroll.scrollTop = scroll.scrollHeight;
}

const musicTracks = [
  { id: "gold-dust", title: "波光", playerTitle: "波光 (Gold Dust)", artist: "NCT 127", cover: "assets/music/song-01.jpg", playable: true },
  { id: "call-me-baby", title: "CALL ME BABY", artist: "EXO", cover: "assets/music/song-02.jpg", playable: false },
  { id: "rover", title: "Rover", artist: "KAI", cover: "assets/music/song-03.jpg", playable: false },
];

let musicAudio = null;
let musicCurrentSong = null;
let musicView = "library";

function musicBackSvg() {
  return '<svg viewBox="0 0 24 24"><path d="m15.4 4.6-7.4 7.4 7.4 7.4-1.4 1.4L5.2 12 14 3.2l1.4 1.4Z"/></svg>';
}

function musicNoteSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M9 4.5v11.2a3.2 3.2 0 1 1-2-3v-9l12-2v12.1a3.2 3.2 0 1 1-2-3V5.5L9 6.8V4.5Z"/></svg>';
}

function musicPlaySvg(isPlaying = false) {
  if (isPlaying) return '<svg viewBox="0 0 24 24"><path d="M6.5 4.5h4v15h-4v-15Zm7 0h4v15h-4v-15Z"/></svg>';
  return '<svg viewBox="0 0 24 24"><path d="m7 4.5 12.5 7.5L7 19.5v-15Z"/></svg>';
}

function musicMoreSvg() {
  return '<svg viewBox="0 0 24 24"><path d="M5 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm7 0a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm7 0a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z"/></svg>';
}

function musicChevronSvg() {
  return '<svg viewBox="0 0 24 24"><path d="m9 4.7 7.3 7.3L9 19.3l-1.4-1.4 5.9-5.9-5.9-5.9L9 4.7Z"/></svg>';
}

function renderMusicBottomBars() {
  const track = musicTracks.find((item) => item.id === musicCurrentSong);
  const isPlaying = Boolean(musicAudio && !musicAudio.paused && !musicAudio.ended);
  return `<div class="music-mini-player">
    <span class="music-mini-cover ${track ? "" : "is-empty"}">${track ? `<img src="${track.cover}" alt="">` : musicNoteSvg()}</span>
    <span class="music-mini-copy">
      <strong>${track ? escapeHTML(track.title) : "未在播放"}</strong>
      <small>${track ? escapeHTML(track.artist) : "选择歌曲开始播放"}</small>
    </span>
    <button type="button" data-action="music-mini-toggle" aria-label="${isPlaying ? "暂停" : "播放"}" ${track ? "" : "disabled"}>${musicPlaySvg(isPlaying)}</button>
    <span class="music-mini-next" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 6 8 6-8 6V6Zm9 0h2.5v12H14V6Z"/></svg></span>
  </div>
  <nav class="music-tabbar" aria-label="音乐导航">
    <span><svg viewBox="0 0 24 24"><path d="m3 10.5 9-7.2 9 7.2V21h-6v-6H9v6H3v-10.5Z"/></svg><em>主页</em></span>
    <span><svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm-7.5 3.5a7.5 7.5 0 0 1 1.8-4.8L4.5 5.4 6 3.9l1.8 1.8A7.5 7.5 0 0 1 12 4.5c1.6 0 3 .5 4.2 1.2L18 3.9l1.5 1.5-1.8 1.8a7.5 7.5 0 0 1 1.8 4.8h-2a5.5 5.5 0 1 0-11 0h-2Z"/></svg><em>广播</em></span>
    <span class="is-active"><svg viewBox="0 0 24 24"><path d="M5 4h14v17H5V4Zm3 2h8v10H8V6Zm3 12h2v2h-2v-2Z"/></svg><em>资料库</em></span>
    <span><svg viewBox="0 0 24 24"><path d="M10.5 3a7.5 7.5 0 1 0 4.7 13.3l4.2 4.2 1.4-1.4-4.2-4.2A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"/></svg><em>搜索</em></span>
  </nav>`;
}

function renderMusicLibrary() {
  musicView = "library";
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="music-page music-library-page">
    <header class="music-library-header">
      <h1>资料库</h1>
      <div class="music-header-tools">
        <span class="music-header-pill">
          <svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-1 3h2v4h4v2h-4v4h-2v-4H7v-2h4V7Z"/></svg>
          <svg viewBox="0 0 24 24"><path d="M4 5h16v2H4V5Zm3 6h10v2H7v-2Zm-3 6h16v2H4v-2Z"/></svg>
        </span>
        <span class="music-profile-badge">Y</span>
      </div>
    </header>
    <div class="music-library-list">
      <button class="music-library-row" type="button" data-action="music-playlists">
        <span class="music-row-icon">${musicNoteSvg()}</span><strong>播放列表</strong><i>${musicChevronSvg()}</i>
      </button>
      <div class="music-library-row is-static">
        <span class="music-row-icon"><svg viewBox="0 0 24 24"><path d="m14.5 4 5.5 5.5-2 2-1.6-1.6-5.7 9.4-2.1-2.1 9.4-5.7L16.4 10l2-2L14.5 4ZM3.5 5.2 7 2l1.6 4.2L4 9l-.5-3.8Z"/></svg></span><strong>艺人</strong><i>${musicChevronSvg()}</i>
      </div>
      <div class="music-library-row is-static">
        <span class="music-row-icon"><svg viewBox="0 0 24 24"><path d="M5 5h14v14H5V5Zm2 2v10h10V7H7Zm1 12h8v2H8v-2Z"/></svg></span><strong>专辑</strong><i>${musicChevronSvg()}</i>
      </div>
      <div class="music-library-row is-static">
        <span class="music-row-icon">${musicNoteSvg()}</span><strong>歌曲</strong><i>${musicChevronSvg()}</i>
      </div>
    </div>
    ${renderMusicBottomBars()}
  </div>`;
}

function renderMusicPlaylists() {
  musicView = "playlists";
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="music-page music-playlists-page">
    <header class="music-playlists-header">
      <button class="music-circle-button" type="button" data-action="music-library" aria-label="返回资料库">${musicBackSvg()}</button>
      <span class="music-playlists-tools">
        <svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z"/></svg>
        <svg viewBox="0 0 24 24"><path d="M4 5h16v2H4V5Zm3 6h10v2H7v-2Zm-3 6h16v2H4v-2Z"/></svg>
      </span>
      <button class="music-circle-button" type="button" aria-label="更多">${musicMoreSvg()}</button>
    </header>
    <h1 class="music-page-title">播放列表</h1>
    <div class="music-track-list">
      ${musicTracks.map((track) => {
        const content = `<img src="${track.cover}" alt="${escapeHTML(track.title)}封面">
          <span class="music-track-copy"><strong>${escapeHTML(track.title)}</strong><small>歌曲 · ${escapeHTML(track.artist)}</small></span>
          <span class="music-track-more">${musicMoreSvg()}</span>`;
        return track.playable
          ? `<button class="music-track-row" type="button" data-action="music-song" data-song-id="${track.id}">${content}</button>`
          : `<div class="music-track-row is-static">${content}</div>`;
      }).join("")}
    </div>
    ${renderMusicBottomBars()}
  </div>`;
}

function syncMusicPlayerUi() {
  const audio = musicAudio;
  if (!audio) return;
  const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
  const current = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
  const currentText = formatMediaTime(current);
  const durationText = duration ? formatMediaTime(duration) : "00:00";
  document.querySelectorAll("[data-music-current]").forEach((node) => { node.textContent = currentText; });
  document.querySelectorAll("[data-music-duration]").forEach((node) => { node.textContent = durationText; });
  const progress = document.querySelector("[data-music-progress]");
  if (progress) {
    progress.max = String(duration || 0);
    progress.value = String(Math.min(current, duration || 0));
  }
  const isPlaying = !audio.paused && !audio.ended;
  document.querySelectorAll("[data-action='music-toggle']").forEach((button) => {
    button.innerHTML = musicPlaySvg(isPlaying);
    button.setAttribute("aria-label", isPlaying ? "暂停" : "播放");
  });
  document.querySelectorAll("[data-action='music-mini-toggle']").forEach((button) => {
    button.innerHTML = musicPlaySvg(isPlaying);
    button.setAttribute("aria-label", isPlaying ? "暂停" : "播放");
  });
}

function ensureMusicAudio() {
  if (musicAudio) return musicAudio;
  musicAudio = new Audio("assets/music/gold-dust.mp3");
  musicAudio.preload = "auto";
  musicAudio.addEventListener("timeupdate", syncMusicPlayerUi);
  musicAudio.addEventListener("durationchange", syncMusicPlayerUi);
  musicAudio.addEventListener("play", syncMusicPlayerUi);
  musicAudio.addEventListener("pause", syncMusicPlayerUi);
  musicAudio.addEventListener("ended", () => {
    musicAudio.currentTime = 0;
    syncMusicPlayerUi();
  });
  return musicAudio;
}

function renderMusicPlayer() {
  musicView = "player";
  musicCurrentSong = "gold-dust";
  phoneScreen.dataset.appTheme = "light";
  const track = musicTracks[0];
  appHost.innerHTML = `<div class="music-page music-player-page">
    <header class="music-player-header">
      <button class="music-player-icon" type="button" data-action="music-playlists" aria-label="返回播放列表">
        <svg viewBox="0 0 24 24"><path d="m6.5 8.5 5.5 5.5 5.5-5.5 1.5 1.5-7 7-7-7 1.5-1.5Z"/></svg>
      </button>
      <span class="music-player-dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <button class="music-player-icon" type="button" data-action="home" aria-label="返回手机主页">${musicMoreSvg()}</button>
    </header>
    <div class="music-player-content">
      <img class="music-player-cover" src="${track.cover}" alt="波光封面">
      <div class="music-player-title-row">
        <h1>${escapeHTML(track.playerTitle)}</h1>
        <span class="music-heart" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20.3 4.2 13A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 19.8 13L12 20.3Z"/></svg><small>55w+</small></span>
      </div>
      <div class="music-player-meta">
        <span>NCT 127</span><em>VIP</em><em>HQ</em><em>原声</em>
      </div>
      <p class="music-lyric">잘 자 내 달빛</p>
      <div class="music-player-progress">
        <input type="range" min="0" max="0" value="0" step="0.1" data-music-progress aria-label="播放进度">
        <div><span data-music-current>00:00</span><span data-music-duration>00:00</span></div>
      </div>
      <div class="music-player-controls">
        <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 7h3l6-4v18l-6-4H5V7Zm11 .7 1.4-1.4 4.9 4.9-4.9 4.9-1.4-1.4 3.5-3.5-3.5-3.5Zm0-3.2L17.4 3l4.2 4.2-4.2 4.2-1.3-1.3 2.9-2.9-3-2.7Z"/></svg></span>
        <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6V5Zm3 7 10-7v14L9 12Z"/></svg></span>
        <button class="music-play-button" type="button" data-action="music-toggle" aria-label="播放">${musicPlaySvg(false)}</button>
        <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2V5ZM5 12l10-7v14L5 12Z"/></svg></span>
        <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5h2v14H4V5Zm4 1h2v12H8V6Zm4-2h2v16h-2V4Zm4 4h2v8h-2V8Zm4 3h2v2h-2v-2Z"/></svg></span>
      </div>
    </div>
  </div>`;
  const audio = ensureMusicAudio();
  audio.currentTime = 0;
  appHost.querySelector("[data-music-progress]")?.addEventListener("input", (event) => {
    audio.currentTime = Number(event.target.value) || 0;
    syncMusicPlayerUi();
  });
  syncMusicPlayerUi();
  audio.play().catch(() => syncMusicPlayerUi());
}

const wuCallSubtitles = [
  { start: 0, end: 2.98, text: "喂？是温哥？" },
  { start: 2.98, end: 6.86, text: "勇志啊～在干嘛呢？哥哥现在好无聊……" },
  { start: 6.86, end: 9.68, text: "不会又在玩游戏吧？？" },
  { start: 9.68, end: 12.18, text: "哦哦，被哥猜到了嘿嘿。" },
  { start: 12.18, end: 18.96, text: "哥说了多少次！没有行程的时候要好好休息呀，你就没有听话的时候。" },
  { start: 18.96, end: 21.88, text: "我不累嘛，就玩一小会。" },
  { start: 21.88, end: 27.08, text: "不累的话……要不要现在来哥房间？哥刚刚洗过澡了。" },
  { start: 27.08, end: 29.66, text: "诶？真的？哥不骗我吧？" },
  { start: 29.66, end: 32.72, text: "啊我干嘛骗你！" },
  { start: 32.72, end: 35, text: "哥，我马上到。" },
];

let wuCallAudio = null;
let overwatchStartupTimer = null;
let overwatchBannerTimer = null;
let overwatchVideo = null;

function wuCallSubtitleAt(time) {
  return wuCallSubtitles.find((item) => time >= item.start && time < item.end) || wuCallSubtitles[wuCallSubtitles.length - 1];
}

function syncWuCallUi() {
  if (!wuCallAudio) return;
  const subtitle = wuCallSubtitleAt(wuCallAudio.currentTime);
  document.querySelectorAll("[data-wu-call-subtitle]").forEach((node) => {
    node.textContent = subtitle.text;
  });
  document.querySelectorAll("[data-wu-call-current]").forEach((node) => {
    node.textContent = formatMediaTime(wuCallAudio.currentTime);
  });
  document.querySelectorAll("[data-wu-call-duration]").forEach((node) => {
    node.textContent = formatMediaTime(wuCallAudio.duration || 35);
  });
  const isPlaying = !wuCallAudio.paused && !wuCallAudio.ended;
  document.querySelectorAll('[data-action="wu-call-toggle"]').forEach((button) => {
    button.innerHTML = musicPlaySvg(isPlaying);
    button.setAttribute("aria-label", isPlaying ? "暂停通话音频" : "继续播放通话音频");
  });
}

function ensureWuCallAudio() {
  if (wuCallAudio) return wuCallAudio;
  wuCallAudio = new Audio("assets/wu-call.mp3");
  wuCallAudio.preload = "auto";
  wuCallAudio.addEventListener("timeupdate", syncWuCallUi);
  wuCallAudio.addEventListener("durationchange", syncWuCallUi);
  wuCallAudio.addEventListener("play", syncWuCallUi);
  wuCallAudio.addEventListener("pause", syncWuCallUi);
  wuCallAudio.addEventListener("ended", syncWuCallUi);
  return wuCallAudio;
}

function clearOverwatchTimers() {
  if (overwatchStartupTimer) clearTimeout(overwatchStartupTimer);
  if (overwatchBannerTimer) clearTimeout(overwatchBannerTimer);
  overwatchStartupTimer = null;
  overwatchBannerTimer = null;
}

function stopOverwatchVideo() {
  clearOverwatchTimers();
  if (overwatchVideo) {
    overwatchVideo.pause();
    overwatchVideo.removeAttribute("src");
    overwatchVideo.load();
    overwatchVideo = null;
  }
}

function renderOverwatchSplash() {
  setLandscapeMode(true);
  phoneScreen.dataset.appTheme = "overwatch-splash";
  appScreen.classList.add("overwatch-splash-mode");
  appHost.innerHTML = `<div class="overwatch-splash-page"><img src="${embeddedImage("overwatchSplash", "assets/overwatch/splash.jpg")}" alt="守望先锋启动画面"></div>`;
  overwatchStartupTimer = window.setTimeout(() => {
    if (appHost.querySelector(".overwatch-splash-page")) {
      appScreen.classList.remove("overwatch-splash-mode");
      renderOverwatchGameplay();
    }
  }, 1000);
}

function renderOverwatchGameplay() {
  phoneScreen.dataset.appTheme = "overwatch-game";
  appScreen.classList.remove("overwatch-splash-mode");
  appHost.innerHTML = `<div class="overwatch-game-page">
    <video class="overwatch-game-video" id="overwatchGameplayVideo" playsinline preload="auto" aria-label="守望先锋游戏视频">
      <source src="assets/overwatch/gameplay.mp4" type="video/mp4">
    </video>
    <div class="overwatch-call-banner" id="overwatchCallBanner" hidden>
      <img src="assets/wu-avatar.jpg" alt="吴是温头像">
      <span class="overwatch-banner-copy"><small>iPhone 音频来电</small><strong>吴是温</strong></span>
      <button class="overwatch-banner-button reject" type="button" data-action="overwatch-call-reject" aria-label="拒绝">${hangupSvg()}</button>
      <button class="overwatch-banner-button accept" type="button" data-action="overwatch-call-accept" aria-label="接听">${answerSvg()}</button>
    </div>
    <button class="overwatch-exit-button" type="button" data-action="home">退出到桌面</button>
  </div>`;
  const video = document.getElementById("overwatchGameplayVideo");
  overwatchVideo = video;
  video.muted = true;
  let bannerShown = false;
  const showBanner = () => {
    if (bannerShown || !appHost.querySelector(".overwatch-game-page")) return;
    bannerShown = true;
    const banner = document.getElementById("overwatchCallBanner");
    if (banner) banner.hidden = false;
  };
  video.addEventListener("playing", () => {
    if (overwatchBannerTimer) clearTimeout(overwatchBannerTimer);
    overwatchBannerTimer = window.setTimeout(showBanner, 2000);
  }, { once: true });
  video.addEventListener("ended", () => {
    if (!bannerShown) showBanner();
  }, { once: true });
  video.addEventListener("error", () => {
    if (!bannerShown) showBanner();
  }, { once: true });
  video.play().catch(() => {
    window.setTimeout(showBanner, 2000);
  });
}

const phoneContacts = [
  { id: "dad", name: "爸爸", section: "B", avatar: "", recent: "昨天", direction: "已接听" },
  { id: "mom", name: "妈妈", section: "M", avatar: "", recent: "周一", direction: "已接听" },
  { id: "zhisheng", name: "志生", section: "Z", avatar: "", recent: "上周五", direction: "呼出" },
  { id: "wu", name: "吴是温", section: "W", avatar: "assets/wu-avatar.jpg", recent: "今天", direction: "来电" },
  { id: "riku", name: "前田 陸", section: "Q", avatar: "assets/instagram/friend-yuk.jpg", recent: "上周四", direction: "已接听" },
  { id: "ryo", name: "广濑 辽", section: "G", avatar: "assets/instagram/friend-ryoyroy.jpg", recent: "上周二", direction: "呼出" },
  { id: "sakya", name: "藤永 咲哉", section: "T", avatar: "assets/instagram/friend-sakufujin.jpg", recent: "", direction: "" },
  { id: "daeyoung", name: "金岱永", section: "J", avatar: "assets/instagram/friend-dykim.jpg", recent: "", direction: "" },
];

let phoneActiveTab = "recents";
let phoneSelectedContact = null;
let phoneDialedNumber = "";
let phoneDialError = false;
let phoneOutgoingContact = null;
let phoneOutgoingNumber = "";

function phoneContactAvatar(contact, extraClass = "") {
  if (contact.avatar) {
    return `<img class="phone-contact-avatar ${extraClass}" src="${contact.avatar}" alt="${escapeHTML(contact.name)}头像">`;
  }
  return `<span class="phone-contact-avatar is-default ${extraClass}" aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg>
  </span>`;
}

function phoneTabIcon(type) {
  const paths = {
    recents: "M12 2.2a9.8 9.8 0 1 0 7 2.9l-1.5 1.5A7.8 7.8 0 1 1 19.8 12h-3.2l4.2 4.2L25 12h-3.2A9.8 9.8 0 0 0 12 2.2Zm-1 5.3h2v4.3l3.2 1.9-1 1.7-4.2-2.5V7.5Z",
    contacts: "M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z",
    dial: "M7.4 3.2a2.2 2.2 0 0 1 3 .5l1.7 2.2a2.2 2.2 0 0 1-.2 2.9l-1 .9c.9 1.7 2.3 3.1 4 4l.9-1a2.2 2.2 0 0 1 2.9-.2l2.2 1.7a2.2 2.2 0 0 1 .5 3l-1.1 1.5a4 4 0 0 1-4.3 1.5C10.8 18.5 5.5 13.2 3.8 8a4 4 0 0 1 1.5-4.3l1.5-1.1.6.6Z",
    search: "M10.5 3a7.5 7.5 0 1 0 4.7 13.3l4.2 4.2 1.4-1.4-4.2-4.2A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z",
  };
  return `<svg viewBox="0 0 24 24"><path d="${paths[type] || paths.recents}"/></svg>`;
}

function phoneContactById(id) {
  return phoneContacts.find((contact) => contact.id === id) || phoneContacts[0];
}

function phoneBackIconSvg() {
  return '<svg viewBox="0 0 24 24"><path d="m15.4 4.6-7.4 7.4 7.4 7.4-1.4 1.4L5.2 12 14 3.2l1.4 1.4Z"/></svg>';
}

function renderPhoneTabs(activeTab) {
  const item = (id, label) => `<button class="${activeTab === id ? "is-active" : ""}" type="button" data-action="phone-tab" data-phone-tab="${id}">
    ${phoneTabIcon(id)}<span>${label}</span>
  </button>`;
  return `<nav class="phone-tabbar" aria-label="电话导航">
    <div class="phone-tabbar-segment">
      ${item("recents", "通话")}
      ${item("contacts", "联系人")}
      ${item("dial", "拨号键盘")}
    </div>
    <button class="phone-tab-search" type="button" aria-label="搜索">${phoneTabIcon("search")}</button>
  </nav>`;
}

function renderPhoneRecents() {
  const recentContacts = phoneContacts.filter((contact) => contact.recent);
  appHost.innerHTML = `<div class="phone-page phone-recents-page">
    <header class="phone-topbar">
      <button class="phone-pill-button" type="button">编辑</button>
      <h1>通话</h1>
      <button class="phone-pill-icon" type="button" aria-label="更多">
        <svg viewBox="0 0 24 24"><path d="M4 7h16v2H4V7Zm3 4h10v2H7v-2Zm-3 4h16v2H4v-2Z"/></svg>
      </button>
    </header>
    <div class="phone-recents-scroll">
      ${recentContacts.map((contact) => {
        const personContent = `${phoneContactAvatar(contact)}
          <span class="phone-contact-copy">
            <strong class="${contact.id === "wu" ? "is-story-call" : ""}">${escapeHTML(contact.name)}</strong>
            <small><i>${contact.direction === "呼出" ? "↗" : "↙"}</i>${escapeHTML(contact.direction)}</small>
          </span>
          <time>${escapeHTML(contact.recent)}</time>`;
        if (contact.id === "wu") {
          return `<div class="phone-recent-row">
            <button class="phone-recent-person" type="button" data-action="phone-contact" data-contact-id="wu">
              ${personContent}
            </button>
            <button class="phone-row-call" type="button" data-action="phone-contact-call" data-contact-id="wu" aria-label="呼叫吴是温">
              ${phoneTabIcon("dial")}
            </button>
          </div>`;
        }
        return `<div class="phone-recent-row is-static">
          <div class="phone-recent-person phone-recent-static">${personContent}</div>
          <span class="phone-row-call phone-row-call-static" aria-hidden="true">${phoneTabIcon("dial")}</span>
        </div>`;
      }).join("")}
    </div>
    ${renderPhoneTabs("recents")}
  </div>`;
}

function renderPhoneContacts() {
  const ordered = [...phoneContacts].sort((a, b) => a.section.localeCompare(b.section));
  let previousSection = "";
  appHost.innerHTML = `<div class="phone-page phone-contacts-page">
    <header class="phone-topbar">
      <button class="phone-pill-icon" type="button" data-action="phone-tab" data-phone-tab="recents" aria-label="返回通话">${phoneBackIconSvg()}</button>
      <h1>联系人</h1>
      <button class="phone-pill-icon" type="button" aria-label="添加联系人">
        <svg viewBox="0 0 24 24"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z"/></svg>
      </button>
    </header>
    <div class="phone-contacts-scroll">
      <div class="phone-my-card">
        ${phoneContactAvatar({ name: "Yushi", avatar: "assets/owner-avatar.jpg" })}
        <span>我的名片</span>
      </div>
      ${ordered.map((contact) => {
        const heading = contact.section !== previousSection ? `<h2>${contact.section}</h2>` : "";
        previousSection = contact.section;
        const content = `${phoneContactAvatar(contact)}<span>${escapeHTML(contact.name)}</span>`;
        if (contact.id === "wu") {
          return `${heading}
          <button class="phone-contact-row" type="button" data-action="phone-contact" data-contact-id="wu">
            ${content}
          </button>`;
        }
        return `${heading}
          <div class="phone-contact-row phone-contact-static">
            ${content}
          </div>`;
      }).join("")}
    </div>
    ${renderPhoneTabs("contacts")}
  </div>`;
}

function renderPhoneDial() {
  const keys = [
    ["1", ""], ["2", "ABC"], ["3", "DEF"],
    ["4", "GHI"], ["5", "JKL"], ["6", "MNO"],
    ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
    ["*", ""], ["0", "+"], ["#", ""],
  ];
  appHost.innerHTML = `<div class="phone-page phone-dial-page">
    <div class="phone-dial-display">
      ${phoneDialedNumber ? `<div class="phone-dial-number">${escapeHTML(phoneDialedNumber)}</div>` : ""}
      ${phoneDialError ? '<p role="alert">请输入号码</p>' : ""}
    </div>
    <div class="phone-dial-pad" aria-label="拨号键盘">
      ${keys.map(([key, letters]) => `<button type="button" data-action="phone-dial-key" data-key="${key}">
        <strong>${key}</strong>${letters ? `<small>${letters}</small>` : ""}
      </button>`).join("")}
    </div>
    <div class="phone-dial-actions">
      <span></span>
      ${phoneDialedNumber ? '<button class="phone-dial-delete" type="button" data-action="phone-dial-delete" aria-label="删除一位">删除</button>' : "<span></span>"}
      <button class="phone-dial-call" type="button" data-action="phone-dial-call" aria-label="呼叫">${phoneTabIcon("dial")}</button>
    </div>
    ${renderPhoneTabs("dial")}
  </div>`;
}

function renderPhoneContact() {
  const contact = phoneContactById(phoneSelectedContact);
  appHost.innerHTML = `<div class="phone-page phone-contact-detail-page">
    <header class="phone-topbar phone-detail-topbar">
      <button class="phone-pill-icon" type="button" data-action="phone-tab" data-phone-tab="${phoneActiveTab}" aria-label="返回">${phoneBackIconSvg()}</button>
      <span></span>
      <button class="phone-pill-icon" type="button" aria-label="编辑">编辑</button>
    </header>
    <div class="phone-contact-detail-scroll">
      ${phoneContactAvatar(contact, "is-large")}
      <h1>${escapeHTML(contact.name)}</h1>
      <p>手机</p>
      <div class="phone-contact-quick-actions">
        <button type="button" data-action="phone-contact-call" data-contact-id="${contact.id}">
          ${phoneTabIcon("dial")}<span>呼叫</span>
        </button>
      </div>
      ${contact.id === "wu" ? '<p class="phone-story-hint">点击“呼叫”可再次触发吴是温的来电。</p>' : ""}
    </div>
    ${renderPhoneTabs(phoneActiveTab)}
  </div>`;
}

function renderPhoneOutgoingCall() {
  const contact = phoneOutgoingContact ? phoneContactById(phoneOutgoingContact) : null;
  const title = contact ? contact.name : phoneOutgoingNumber;
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="phone-outgoing-screen">
    ${contact ? phoneContactAvatar(contact, "is-outgoing") : phoneContactAvatar({ name: title, avatar: "" }, "is-outgoing")}
    <h1>${escapeHTML(title)}</h1>
    <p>正在呼叫</p>
    <button class="phone-outgoing-end" type="button" data-action="phone-end-outgoing" aria-label="挂断">
      ${hangupSvg()}<span>挂断</span>
    </button>
  </div>`;
}

function renderPhoneApp(tab = phoneActiveTab) {
  phoneActiveTab = tab;
  phoneScreen.dataset.appTheme = "light";
  if (tab === "contacts") renderPhoneContacts();
  else if (tab === "dial") renderPhoneDial();
  else renderPhoneRecents();
}

const youtubeVideos = [
  {
    id: "tarot",
    title: "【塔罗】wish特辑！超详细解析yusion双人关系及后续发展",
    meta: "6.2万次观看 13小时前",
    image: "assets/youtube/video-01.jpg",
  },
  {
    id: "osaka",
    title: "【NCT WISH】Photo by勇志是温.走了又走的步行Date in OSAKA|Datelog|是温 勇志",
    meta: "10.3万次观看 12月15日",
    image: "assets/youtube/video-02.jpg",
  },
  {
    id: "overwatch",
    title: "【守望先锋】全网最爽金驭五杀",
    meta: "503次观看 2小时前",
    image: "assets/youtube/video-03.jpg",
  },
  {
    id: "minecraft",
    title: "mc12个你不知道的冷知识！老玩家看过来！",
    meta: "4.4万次观看 3月23日",
    image: "assets/youtube/video-04.jpg",
  },
  {
    id: "mma",
    title: "Nctwish年末:MMA双人开场舞蹈现场",
    meta: "20.2万次观看 11月15日",
    image: "assets/youtube/video-05.jpg",
  },
  {
    id: "yusion",
    title: "【yusion】剪辑向|依旧在你身边的我",
    meta: "8万次观看 12月15日",
    image: "assets/youtube/video-06.jpg",
  },
  {
    id: "barcelona",
    title: "战报|巴萨2:1双杀马竞 亚马尔的无解表现",
    meta: "3.1万次观看 12月3日",
    image: "assets/youtube/video-07.jpg",
  },
  {
    id: "yusion-hands",
    title: "【yusion】十指紧扣的瞬间，我彻底占据你了吗",
    meta: "天使降临兔子洞 · yushi已点赞",
    image: "assets/youtube/video-08.jpg",
    video: "assets/youtube/video-08.mp4",
    uploader: "天使降临兔子洞",
    playable: true,
  },
];

let youtubeDetailVideo = null;

function youtubeIcon(type) {
  const paths = {
    home: "M3 10.7 12 3l9 7.7V21h-6v-6H9v6H3v-10.3Z",
    shorts: "M17.8 4.2c1 .6 1.4 1.9.8 2.9l-6.3 11c-.7 1.2-2.2 1.6-3.4.9-1-.6-1.4-1.9-.8-2.9l6.3-11c.7-1.2 2.2-1.6 3.4-.9Zm-2.2 7.6-2.5-1.3v4.3l3.3-1.7-2.2-3Z",
    plus: "M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4Z",
    subscriptions: "M4 4h16v11H4V4Zm2 2v7h12V6H6Zm1 11h10v2H7v-2Zm12.5-13 1.8.6-2.4 7.1-1.9-.6 2.5-7.1Z",
    library: "M4 5h11v14H4V5Zm2 2v10h7V7H6Zm10.2-1.5 2-.5 3 12.3-1.9.5-3.1-12.3Z",
    mic: "M12 14.2a3.2 3.2 0 0 0 3.2-3.2V5a3.2 3.2 0 0 0-6.4 0v6a3.2 3.2 0 0 0 3.2 3.2Zm6.2-3.2h1.8a8 8 0 0 1-7 8v2h-2v-2a8 8 0 0 1-7-8h1.8a6.2 6.2 0 0 0 12.4 0Z",
    more: "M12 8.3a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Zm0 5.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Zm0 5.4a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z",
    back: "m15.4 4.6-7.4 7.4 7.4 7.4-1.4 1.4L5.2 12 14 3.2l1.4 1.4Z",
  };
  return `<svg viewBox="0 0 24 24"><path d="${paths[type] || paths.home}"/></svg>`;
}

function renderYoutubeSplash() {
  phoneScreen.dataset.appTheme = "youtube-splash";
  appScreen.classList.add("youtube-splash-mode");
  appHost.innerHTML = `<div class="youtube-splash-page"><img src="${embeddedImage("youtubeSplash", "assets/youtube/startup.jpg")}" alt="YouTube 启动画面"></div>`;
  window.setTimeout(() => {
    if (appHost.querySelector(".youtube-splash-page")) {
      appScreen.classList.remove("youtube-splash-mode");
      renderYoutubeHome();
    }
  }, 1000);
}

function renderYoutubeTabs(active = "home") {
  const items = [
    ["home", "首页"],
    ["shorts", "Shorts"],
    ["plus", ""],
    ["subscriptions", "订阅内容"],
    ["library", "媒体库"],
  ];
  return `<nav class="youtube-tabbar" aria-label="YouTube导航">
    ${items.map(([id, label]) => `<button class="${id === "plus" ? "is-create" : ""} ${active === id ? "is-active" : ""}" type="button" aria-label="${label || "创建"}" ${id !== "plus" ? `data-action="youtube-tab" data-youtube-tab="${id}"` : ""}>
      ${youtubeIcon(id)}${label ? `<span>${label}</span>` : ""}
    </button>`).join("")}
  </nav>`;
}

function renderYoutubeHome() {
  phoneScreen.dataset.appTheme = "light";
  appScreen.classList.remove("youtube-splash-mode");
  appHost.innerHTML = `<div class="youtube-page youtube-home-page">
    <header class="youtube-topbar">
      <button class="youtube-round-button" type="button" data-action="home" aria-label="返回手机主页">${youtubeIcon("back")}</button>
      <button class="youtube-search-box" type="button" aria-label="搜索">
        <span>搜索</span>
      </button>
      <button class="youtube-icon-button" type="button" aria-label="语音搜索">${youtubeIcon("mic")}</button>
      <button class="youtube-icon-button" type="button" aria-label="更多">${youtubeIcon("more")}</button>
    </header>
    <div class="youtube-feed">
      ${youtubeVideos.map((video) => `<article class="youtube-card ${video.playable ? "is-playable" : "is-static"}">
        ${video.playable ? `<button class="youtube-thumbnail" type="button" data-action="youtube-video" data-video-id="${video.id}" aria-label="打开视频：${escapeHTML(video.title)}">
          <img src="${video.image}" alt="${escapeHTML(video.title)}">
        </button>` : `<div class="youtube-thumbnail">
          <img src="${video.image}" alt="${escapeHTML(video.title)}">
        </div>`}
        ${video.playable ? `<button class="youtube-card-copy" type="button" data-action="youtube-video" data-video-id="${video.id}">
          <strong>${escapeHTML(video.title)}</strong>
          <small>${escapeHTML(video.meta)}</small>
        </button>` : `<div class="youtube-card-copy">
          <strong>${escapeHTML(video.title)}</strong>
          <small>${escapeHTML(video.meta)}</small>
        </div>`}
      </article>`).join("")}
    </div>
    ${renderYoutubeTabs("home")}
  </div>`;
}

function renderYoutubeDetail(videoId) {
  const video = youtubeVideos.find((item) => item.id === videoId && item.playable) || youtubeVideos.find((item) => item.playable);
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="youtube-page youtube-detail-page">
    <header class="youtube-watch-topbar">
      <button class="youtube-round-button" type="button" data-action="youtube-home" aria-label="返回 YouTube 首页">${youtubeIcon("back")}</button>
      <strong>观看</strong>
      <button class="youtube-round-button" type="button" data-action="home" aria-label="返回手机主页">${youtubeIcon("home")}</button>
    </header>
    <div class="youtube-detail-scroll">
      <div class="youtube-detail-player">
        <video id="youtubeDetailVideo" playsinline preload="auto" autoplay poster="${video.image}" aria-label="${escapeHTML(video.title)}">
          <source src="${video.video}" type="video/mp4">
        </video>
      </div>
      <section class="youtube-detail-info">
        <h1>${escapeHTML(video.title)}</h1>
        <div class="youtube-uploader-row">
          <span class="youtube-uploader-avatar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg></span>
          <strong>${escapeHTML(video.uploader)}</strong>
        </div>
        <p class="youtube-liked-status">yushi已点赞</p>
        <div class="youtube-action-row" aria-label="视频操作">
          <span><svg viewBox="0 0 24 24"><path d="M8 10h2v10H8V10Zm4-6 4.5 1-1 5H20v2l-2.5 6H10V10l2-6Z"/></svg>赞</span>
          <span><svg viewBox="0 0 24 24"><path d="M16 14h-2V4h2v10Zm-4 6-4.5-1 1-5H4v-2l2.5-6H14v14l-2 6Z"/></svg>不喜欢</span>
          <span><svg viewBox="0 0 24 24"><path d="m14 5 7 7-7 7-1.4-1.4 4.6-4.6H3v-2h14.2l-4.6-4.6L14 5Z"/></svg>分享</span>
          <span><svg viewBox="0 0 24 24"><path d="M6 4h12v16l-6-4-6 4V4Z"/></svg>保存</span>
        </div>
        <button class="youtube-comments-toggle" type="button" data-action="youtube-toggle-comments" aria-expanded="false">
          <span>评论 <b>5</b></span><i>${musicChevronSvg()}</i>
        </button>
        <section class="youtube-comments-panel" id="youtubeCommentsPanel" hidden aria-label="评论区">
          <div class="youtube-comment-row">
            <span class="youtube-comment-avatar is-default" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg></span>
            <p>好感动......</p>
          </div>
          <div class="youtube-comment-row">
            <span class="youtube-comment-avatar is-default" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg></span>
            <p>1399</p>
          </div>
          <div class="youtube-comment-row">
            <span class="youtube-comment-avatar is-default" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg></span>
            <p>对彼此充满占有欲的我们yusion</p>
          </div>
          <div class="youtube-comment-row">
            <span class="youtube-comment-avatar is-default" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg></span>
            <p>好喜欢 猫猫兔兔看得人心软软</p>
          </div>
          <div class="youtube-comment-row is-self">
            <span class="youtube-comment-avatar is-default" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 12.2a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6Zm-7.7 8.6c0-3.6 3.5-6.5 7.7-6.5s7.7 2.9 7.7 6.5H4.3Z"/></svg></span>
            <div><strong>ys</strong><p>原来看着他的时候是这样的眼神啊</p></div>
          </div>
        </section>
      </section>
    </div>
  </div>`;
  youtubeDetailVideo = document.getElementById("youtubeDetailVideo");
  youtubeDetailVideo.currentTime = 0;
  youtubeDetailVideo.play().catch(() => {});
}

function renderIncomingCall() {
  appHost.innerHTML = `<div class="call-screen">
    <div class="call-person">
      <img class="avatar" src="assets/wu-avatar.jpg" alt="吴是温头像">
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
      <img class="avatar" src="assets/wu-avatar.jpg" alt="吴是温头像">
      <h1>已拒绝来电</h1>
      <p>吴是温 · 来电</p>
      <button class="text-button" type="button" data-action="home">返回主页</button>
    </div>
  </div>`;
}

function renderAcceptedCall() {
  setLandscapeMode(false);
  stopOverwatchVideo();
  appScreen.classList.remove("overwatch-splash-mode");
  phoneScreen.dataset.appTheme = "light";
  appHost.innerHTML = `<div class="call-screen audio-call-screen">
    <div class="call-person audio-call-person">
      <img class="avatar" src="assets/wu-avatar.jpg" alt="吴是温头像">
      <h1>吴是温</h1>
      <p>已接通 · 通话中</p>
    </div>
    <div class="wu-call-subtitle-card" role="status">
      <span>中文翻译</span>
      <p data-wu-call-subtitle>${escapeHTML(wuCallSubtitles[0].text)}</p>
      <div class="wu-call-time"><span data-wu-call-current>00:00</span><span data-wu-call-duration>00:35</span></div>
    </div>
    <div class="call-actions wu-call-actions">
      <button class="call-action call-pause" type="button" data-action="wu-call-toggle" aria-label="暂停通话音频">
        <span>${musicPlaySvg(false)}</span>暂停
      </button>
      <button class="call-action end" type="button" data-action="end-call">
        <span>${hangupSvg()}</span>结束通话
      </button>
    </div>
  </div>`;
  const audio = ensureWuCallAudio();
  audio.currentTime = 0;
  syncWuCallUi();
  audio.play().catch(() => syncWuCallUi());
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
  stopAllMedia();
  setKakaoChatMode(false);
  setLineChatMode(false);
  appScreen.classList.remove("kakao-splash-mode");
  appScreen.classList.remove("line-splash-mode");
  appScreen.classList.remove("naver-splash-mode");
  appScreen.classList.remove("instagram-splash-mode");
  appScreen.classList.remove("youtube-splash-mode");
  appScreen.classList.remove("overwatch-splash-mode");
  setLandscapeMode(false);
  phoneScreen.dataset.appTheme = "light";
  showScreen("app");
  if (key === "kakao") {
    renderKakaoSplash();
  } else if (key === "line") {
    renderLineSplash();
  } else if (key === "naver") {
    renderNaverSplash();
  } else if (key === "instagram") {
    renderInstagramSplash();
  } else if (key === "notes") {
    renderNotes();
  } else if (key === "papago") {
    papagoDrawerOpen = false;
    renderPapago();
  } else if (key === "photos") {
    activePhotoCollection = "main";
    renderPhotos();
  } else if (key === "weather") {
    renderWeather();
  } else if (key === "calendar") {
    renderCalendar();
  } else if (key === "baemin") {
    renderBaeminHome();
  } else if (key === "messages") {
    renderMessagesList();
  } else if (key === "music") {
    musicCurrentSong = musicAudio && !musicAudio.ended ? "gold-dust" : null;
    musicView = "library";
    renderMusicLibrary();
  } else if (key === "overwatch") {
    renderOverwatchSplash();
  } else if (key === "phone") {
    phoneActiveTab = "recents";
    phoneSelectedContact = null;
    phoneDialedNumber = "";
    phoneDialError = false;
    phoneOutgoingContact = null;
    phoneOutgoingNumber = "";
    renderPhoneApp("recents");
  } else if (key === "youtube") {
    renderYoutubeSplash();
  } else {
    renderDisplayApp(key);
  }
}

document.querySelectorAll("[data-app]").forEach((button) => {
  button.addEventListener("click", () => openApp(button.dataset.app));
});

async function openViewer(index, collectionName = activePhotoCollection) {
  const collection = photoCollections[collectionName] || photoCollections.main;
  const photo = collection.photos[index];
  if (!photo) return;
  lastFocusedElement = document.activeElement;
  viewerVideo.pause();
  viewerVideo.removeAttribute("src");
  viewerVideo.hidden = true;
  if (viewerObjectUrl) {
    URL.revokeObjectURL(viewerObjectUrl);
    viewerObjectUrl = null;
  }
  if (photo.type === "video") {
    viewerImage.hidden = true;
    viewerImage.src = "";
    viewerVideo.src = photo.src;
    viewerVideo.poster = photo.thumb || "";
    viewerVideo.hidden = false;
    viewerCaption.textContent = photo.caption;
    mediaViewer.hidden = false;
    document.getElementById("viewerClose").focus();
    viewerVideo.play().catch(() => {});
    return;
  }
  viewerImage.hidden = false;
  viewerImage.src = photo.thumb || photo.src;
  viewerImage.alt = photo.title + "放大查看";
  viewerCaption.textContent = photo.caption;
  mediaViewer.hidden = false;
  document.getElementById("viewerClose").focus();
  try {
    const response = await fetch(photo.src);
    if (!response.ok) throw new Error("Image request failed");
    viewerObjectUrl = URL.createObjectURL(await response.blob());
    viewerImage.src = viewerObjectUrl;
  } catch {
    viewerImage.src = photo.src;
  }
}

function closeViewer() {
  mediaViewer.hidden = true;
  viewerImage.src = "";
  viewerVideo.pause();
  viewerVideo.removeAttribute("src");
  viewerVideo.load();
  viewerVideo.hidden = true;
  if (viewerObjectUrl) {
    URL.revokeObjectURL(viewerObjectUrl);
    viewerObjectUrl = null;
  }
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;
  const action = actionTarget.dataset.action;

  if (action === "show-passcode") {
    showPasscode();
  } else if (action === "cancel-passcode") {
    cancelPasscode();
  } else if (action === "home") {
    showScreen("home");
  } else if (action === "kakao-friends") {
    stopAllMedia();
    renderKakaoFriends();
  } else if (action === "kakao-chats") {
    stopAllMedia();
    renderKakaoChatList();
  } else if (action === "kakao-more") {
    stopAllMedia();
    renderKakaoMore();
  } else if (action === "open-ad") {
    stopAllMedia();
    renderKakaoAd(actionTarget.dataset.adId);
  } else if (action === "open-other-chat") {
    stopAllMedia();
    renderOtherChat(actionTarget.dataset.chatId);
  } else if (action === "notes") {
    renderNotes();
  } else if (action === "open-note") {
    renderNoteDetail(actionTarget.dataset.noteYear, Number(actionTarget.dataset.noteIndex));
  } else if (action === "papago-menu") {
    papagoDrawerOpen = !papagoDrawerOpen;
    renderPapago();
  } else if (action === "papago-main") {
    papagoDrawerOpen = false;
    renderPapago();
  } else if (action === "papago-history") {
    papagoDrawerOpen = false;
    renderPapagoHistory();
  } else if (action === "papago-record") {
    renderPapagoRecord(actionTarget.dataset.recordId);
  } else if (action === "papago-toggle-target") {
    papagoTargetLanguage = papagoTargetLanguage === "ko" ? "zh" : "ko";
    if (papagoView === "record" && papagoCurrentRecord) renderPapagoRecord(papagoCurrentRecord);
    else if (papagoView === "history") renderPapagoHistory();
    else renderPapago();
  } else if (action === "line-home") {
    renderLineHome();
  } else if (action === "line-chat") {
    renderLineChat(actionTarget.dataset.lineChat);
  } else if (action === "naver-home") {
    renderNaverHome();
  } else if (action === "naver-search") {
    renderNaverSearch();
  } else if (action === "naver-forum") {
    renderNaverForum();
  } else if (action === "naver-mma") {
    renderNaverArticle();
  } else if (action === "instagram-home") {
    renderInstagramHomeFeed();
  } else if (action === "instagram-profile") {
    renderInstagramProfile();
  } else if (action === "instagram-following") {
    renderInstagramFollowing();
  } else if (action === "instagram-sion-profile") {
    renderInstagramSionProfile();
  } else if (action === "instagram-sion-post") {
    instagramCommentOpen = false;
    instagramPostOrigin = "sion-profile";
    renderInstagramSionPost(actionTarget.dataset.postId);
  } else if (action === "instagram-post") {
    instagramCommentOpen = false;
    instagramPostOrigin = "profile";
    renderInstagramPost(actionTarget.dataset.postId, 0);
  } else if (action === "instagram-feed-post") {
    instagramCommentOpen = false;
    instagramPostOrigin = "feed";
    instagramActiveAccount = actionTarget.dataset.account;
    instagramCurrentPost = actionTarget.dataset.postId;
    renderCurrentInstagramPost();
  } else if (action === "instagram-prev-image" || action === "instagram-next-image") {
    const post = instagramPosts.find((item) => item.id === instagramCurrentPost);
    const delta = action === "instagram-next-image" ? 1 : -1;
    const nextIndex = (instagramCurrentImage + delta + post.images.length) % post.images.length;
    renderInstagramPost(post.id, nextIndex);
  } else if (action === "instagram-like") {
    if (instagramLikedPosts.has(instagramCurrentPost)) instagramLikedPosts.delete(instagramCurrentPost);
    else instagramLikedPosts.add(instagramCurrentPost);
    renderCurrentInstagramPost();
  } else if (action === "instagram-feed-like") {
    const id = actionTarget.dataset.postId;
    if (instagramLikedPosts.has(id)) instagramLikedPosts.delete(id);
    else instagramLikedPosts.add(id);
    actionTarget.classList.toggle("is-liked", instagramLikedPosts.has(id));
  } else if (action === "instagram-feed-comments") {
    instagramPostOrigin = "feed";
    instagramActiveAccount = actionTarget.dataset.account;
    instagramCurrentPost = actionTarget.dataset.postId;
    instagramCommentOpen = true;
    renderCurrentInstagramPost();
  } else if (action === "instagram-comments") {
    instagramCommentOpen = true;
    renderCurrentInstagramPost();
  } else if (action === "instagram-close-comments") {
    instagramCommentOpen = false;
    renderCurrentInstagramPost();
  } else if (action === "open-chat") {
    stopAllMedia();
    if (chatState.everOpened && !chatState.done) completeChatToEnd();
    chatState.everOpened = true;
    renderKakaoChat();
  } else if (action === "play-confession") {
    renderConfessionCall();
  } else if (action === "play-promise") {
    playPromiseMessage();
  } else if (action === "close-confession") {
    stopAllMedia();
    renderKakaoChat();
  } else if (action === "photos") {
    renderPhotos();
  } else if (action === "photo-collection") {
    activePhotoCollection = actionTarget.dataset.collection === "hidden" ? "hidden" : "main";
    renderPhotos();
  } else if (action === "view-photo") {
    openViewer(Number(actionTarget.dataset.photoIndex), actionTarget.dataset.collection || activePhotoCollection);
  } else if (action === "calendar-day") {
    renderCalendarDay(actionTarget.dataset.date);
  } else if (action === "calendar-today") {
    renderCalendar();
  } else if (action === "baemin-orders") {
    renderBaeminOrders();
  } else if (action === "baemin-home") {
    renderBaeminHome();
  } else if (action === "baemin-order") {
    renderBaeminOrderDetail(actionTarget.dataset.orderId);
  } else if (action === "phone-tab") {
    phoneSelectedContact = null;
    phoneDialError = false;
    renderPhoneApp(actionTarget.dataset.phoneTab);
  } else if (action === "open-sms") {
    smsCurrentConversation = actionTarget.dataset.smsId;
    renderSmsConversation();
  } else if (action === "sms-back") {
    renderMessagesList();
  } else if (action === "music-playlists") {
    renderMusicPlaylists();
  } else if (action === "music-library") {
    renderMusicLibrary();
  } else if (action === "music-song") {
    renderMusicPlayer();
  } else if (action === "music-toggle" || action === "music-mini-toggle") {
    const audio = ensureMusicAudio();
    if (audio.paused) audio.play().catch(() => syncMusicPlayerUi());
    else audio.pause();
  } else if (action === "music-seek") {
    const audio = ensureMusicAudio();
    audio.currentTime = Number(actionTarget.value) || 0;
  } else if (action === "overwatch-call-accept") {
    renderAcceptedCall();
  } else if (action === "overwatch-call-reject") {
    const banner = document.getElementById("overwatchCallBanner");
    if (banner) banner.hidden = true;
    if (overwatchVideo && !overwatchVideo.ended) overwatchVideo.play().catch(() => {});
  } else if (action === "wu-call-toggle") {
    const audio = ensureWuCallAudio();
    if (audio.paused) audio.play().catch(() => syncWuCallUi());
    else audio.pause();
  } else if (action === "phone-contact") {
    if (actionTarget.dataset.contactId === "wu") {
      phoneSelectedContact = "wu";
      renderPhoneContact();
    }
  } else if (action === "phone-contact-call") {
    const contact = phoneContactById(actionTarget.dataset.contactId);
    if (contact.id === "wu") {
      renderIncomingCall();
    }
  } else if (action === "phone-dial-key") {
    if (phoneDialedNumber.length < 18) phoneDialedNumber += actionTarget.dataset.key;
    phoneDialError = false;
    renderPhoneDial();
  } else if (action === "phone-dial-delete") {
    phoneDialedNumber = phoneDialedNumber.slice(0, -1);
    phoneDialError = false;
    renderPhoneDial();
  } else if (action === "phone-dial-call") {
    if (!phoneDialedNumber) {
      phoneDialError = true;
      renderPhoneDial();
    } else {
      phoneOutgoingContact = null;
      phoneOutgoingNumber = phoneDialedNumber;
      renderPhoneOutgoingCall();
    }
  } else if (action === "phone-end-outgoing") {
    phoneOutgoingContact = null;
    phoneOutgoingNumber = "";
    renderPhoneDial();
  } else if (action === "youtube-home") {
    renderYoutubeHome();
  } else if (action === "youtube-tab") {
    if (actionTarget.dataset.youtubeTab === "home") renderYoutubeHome();
  } else if (action === "youtube-video") {
    renderYoutubeDetail(actionTarget.dataset.videoId);
  } else if (action === "youtube-toggle-comments") {
    const panel = document.getElementById("youtubeCommentsPanel");
    if (panel) {
      panel.hidden = !panel.hidden;
      actionTarget.setAttribute("aria-expanded", String(!panel.hidden));
    }
  } else if (action === "reject-call") {
    renderRejectedCall();
  } else if (action === "accept-call") {
    renderAcceptedCall();
  } else if (action === "end-call") {
    showScreen("home");
  }
});

document.getElementById("viewerClose").addEventListener("click", closeViewer);
mediaViewer.addEventListener("click", (event) => {
  if (event.target === mediaViewer) closeViewer();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !mediaViewer.hidden) closeViewer();
});
document.querySelector(".home-indicator")?.addEventListener("click", () => {
  if (currentScreen === "app") showScreen("home");
});

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function preloadDeferredMedia() {
  const connection = navigator.connection;
  if (connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || "")) return;
  window.setTimeout(() => {
    try {
      const callAudio = ensureWuCallAudio();
      callAudio.preload = "auto";
      callAudio.load();
    } catch {}
    window.setTimeout(() => {
      try {
        if (!document.querySelector(".music-player-page") &&
            (!musicAudio || (musicAudio.paused && !musicAudio.ended && musicAudio.currentTime === 0))) {
          const music = ensureMusicAudio();
          music.preload = "auto";
          music.load();
        }
      } catch {}
    }, 1200);
  }, 500);
}

updateClock();
window.setInterval(updateClock, 10000);
updatePasscodeDots();
setupHomePager();
showScreen("lock");
if (document.readyState === "complete") preloadDeferredMedia();
else window.addEventListener("load", preloadDeferredMedia, { once: true });
