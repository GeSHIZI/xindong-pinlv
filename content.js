window.QUIZ = {
  types: [
    {
      id: "gravity", name: "重力系", color: "#A987E8",
      tag: "认真投入", line: "见面之前，喜欢先把时间留出来",
      detail: "你会提前留出见面的时间，也容易记住下次一起做什么。对你来说，约好的事能如期发生很重要。"
    },
    {
      id: "float", name: "浮力系", color: "#40B6A7",
      tag: "相处随性", line: "等两个人都有空，再约也来得及",
      detail: "正好都有空，你就愿意见一面。平时想起对方再联系，也能让你觉得自在。"
    },
    {
      id: "wave", name: "电波系", color: "#7764D6",
      tag: "聊得合拍", line: "有共同爱好，两个人更容易聊熟",
      detail: "比起交换近况，你更喜欢和对方聊都感兴趣的事。能一起开玩笑、聊上别人不一定懂的细节，对你很有吸引力。"
    },
    {
      id: "deep", name: "深海系", color: "#3983AD",
      tag: "慢慢说开", line: "有了情绪，习惯先自己理一理",
      detail: "遇到一件介意的事，你当时可能不会表现出来。你更喜欢留点时间，弄清心里的感受，再决定要不要说。"
    },
    {
      id: "moon", name: "月光系", color: "#A2B7EA",
      tag: "含蓄示好", line: "喜欢一个人，会把心意放进小事里",
      detail: "你倾向于慢慢留意对方的喜好，比如见面时带上对方提过的零食。这样的心意很具体，即使你平时很少挂在嘴边。"
    },
    {
      id: "trigger", name: "地雷系", color: "#F05A75",
      tag: "当场表达", line: "心里介意的话，习惯当时就说",
      detail: "碰到让你介意的事，你比较愿意当时就让对方知道。别人能及时听懂你的态度，对你很重要。"
    },
    {
      id: "gloom", name: "郁娇系", color: "#986F94",
      tag: "在意回应", line: "也想看看，对方会不会主动找你",
      detail: "如果一直都是你先联系，你可能会等一等，看看对方的反应。还拿不准对方的心意时，你倾向于先留意相处中的细节。"
    },
    {
      id: "prickly", name: "傲沉系", color: "#9EBA67",
      tag: "不爱点破", line: "有些心思，更想先留给自己",
      detail: "熟起来后，你可以和人开不少玩笑。真有在意的人或事，你可能还是更喜欢借一件小事表达，留点自己的余地。"
    },
    {
      id: "clear", name: "清醒系", color: "#D4AE3D",
      tag: "有话直说", line: "想知道对方怎么想，习惯直接问",
      detail: "碰到还没说清的相处习惯，你更愿意问本人。轮到你表达心意时，你也希望对方能听明白。"
    },
    {
      id: "guard", name: "守护系", color: "#E98A4E",
      tag: "行动关心", line: "关心一个人，往往先看能帮什么忙",
      detail: "你偏爱和对方聊最近过得怎么样。听说对方遇到了难处，你比较习惯一起想办法。"
    },
    {
      id: "lean", name: "依赖系", color: "#DF8D9B",
      tag: "喜欢陪伴", line: "平时常聊几句，就觉得亲近",
      detail: "即使没什么特别的事，你也喜欢找对方说说近况。遇到烦心事时，陪着聊一会儿也是你看重的相处方式。"
    },
    {
      id: "play", name: "轻浮系", color: "#F4B562",
      tag: "爱开玩笑", line: "和人熟起来，玩笑也多起来",
      detail: "你喜欢和熟人开点玩笑，也往往愿意主动找人聊天。别人看出你格外在意什么，你通常也挺自在。"
    }
  ],
  questions: [
    {
      id: "weekend", scene: "约见面",
      title: "要和朋友见面，你喜欢什么时候把时间定下来？",
      options: [
        { text: "提前几天就把时间定好", types: ["gravity"] },
        { text: "先约个大概，临近了再定具体时间", types: [] },
        { text: "等到当天，都有空就见", types: ["float"] }
      ]
    },
    {
      id: "share", scene: "随手分享",
      title: "平时给朋友发东西，你最常发哪类？",
      options: [
        { text: "跟我们共同爱好有关的新消息", types: ["wave"] },
        { text: "一张能让我想起两个人往事的照片", types: ["moon"] },
        { text: "对方看了多半会笑的视频", types: ["play"] },
        { text: "我今天碰上的一件小事", types: ["lean"] },
        { text: "我很少主动发这些", types: [] }
      ]
    },
    {
      id: "noticed", scene: "被看出来",
      title: "朋友看出你很期待这次见面，你通常是什么反应？",
      options: [
        { text: "很自然，愿意让朋友知道我确实期待", types: ["clear"] },
        { text: "有点不好意思，更想把这份心情留给自己", types: ["prickly"] },
        { text: "觉得挺好玩，会顺势开个玩笑", types: ["play"] },
        { text: "会留意对方是不是也一样期待", types: ["gloom"] }
      ]
    },
    {
      id: "support", scene: "朋友有烦恼",
      title: "朋友跟你说最近有件事挺烦。你通常先做什么？",
      options: [
        { text: "听对方把事情讲完", types: [] },
        { text: "看看有没有具体能帮上的忙", types: ["guard"] },
        { text: "先问问对方是想聊聊，还是想一起想办法", types: ["clear"] }
      ]
    },
    {
      id: "quiet", scene: "聊天少了",
      title: "原本常找你聊天的人，最近来消息少了。你通常会怎么做？",
      options: [
        { text: "有想说的事就照样找对方", types: ["lean"] },
        { text: "留意一阵，看看对方会不会主动来找我", types: ["gloom"] },
        { text: "找机会问问最近是不是有点忙", types: ["clear"] },
        { text: "先各忙各的，想起来再聊", types: ["float"] }
      ]
    },
    {
      id: "cancel", scene: "临时有变",
      title: "出门前，朋友说今天来不了了。你最先想到什么？",
      options: [
        { text: "看看哪天还能见，把下次约上", types: ["gravity"] },
        { text: "看看自己今天还能去哪儿逛逛", types: ["float"] },
        { text: "如果我有点失望，会直接让朋友知道", types: ["trigger"] },
        { text: "想知道对方接下来会不会主动再约我", types: ["gloom"] }
      ]
    },
    {
      id: "joke", scene: "有点介意",
      title: "朋友开了一个让你不太舒服的玩笑，你通常会怎么处理？",
      options: [
        { text: "当时就让对方知道我不喜欢这个玩笑", types: ["trigger"] },
        { text: "先放一放，等想清楚再决定要不要提", types: ["deep"] },
        { text: "换个话题，当下不太想让人看出我介意", types: ["prickly"] },
        { text: "有一点介意，过后也就算了", types: [] }
      ]
    },
    {
      id: "company", scene: "难得有空",
      title: "你和在意的人都有半天空闲，你最想怎么过？",
      options: [
        { text: "一起做件我们都喜欢的事", types: ["wave"] },
        { text: "待在一块儿，各做各的也行", types: ["lean"] },
        { text: "先碰头，到时候再决定去哪儿", types: ["float"] },
        { text: "我更想把这半天留给自己", types: [] }
      ]
    },
    {
      id: "different", scene: "选餐厅",
      title: "几个人商量去哪儿吃饭，你有一家特别想去的店。你通常会怎么做？",
      options: [
        { text: "直接把店名提出来，让大家一起选", types: ["clear"] },
        { text: "先看看有没有人也想去，再附和", types: ["gloom"] },
        { text: "简单提一句，大家没兴趣就换一家", types: ["float"] },
        { text: "先听大家的，自己以后再去也行", types: [] }
      ]
    },
    {
      id: "thanks", scene: "想说谢谢",
      title: "一个熟人顺手帮了你一个忙，你最习惯怎么表达谢意？",
      options: [
        { text: "直接告诉对方，这件事帮了我什么", types: ["clear"] },
        { text: "下次见面，带个对方喜欢的小东西", types: ["moon"] },
        { text: "记下这个人情，下回有需要时也搭把手", types: ["guard"] }
      ]
    },
    {
      id: "newplace", scene: "人多的时候",
      title: "到了一个聚会，里面有个你想熟起来的人。你会怎么靠近？",
      options: [
        { text: "找两个人都熟悉的话题聊几句", types: ["wave"] },
        { text: "找个轻松的机会逗对方笑一笑", types: ["play"] },
        { text: "等对方也有想聊的意思，我再走过去", types: ["gloom"] },
        { text: "先在大家一起活动时多接触几次", types: ["float"] }
      ]
    },
    {
      id: "date", scene: "重要日子",
      title: "朋友盼了很久的事情终于定下来了。你一般会怎么做？",
      options: [
        { text: "把日子记下来，到了那天再问问进展", types: ["gravity"] },
        { text: "留意有没有需要我搭把手的地方", types: ["guard"] },
        { text: "当面替对方高兴，过后不一定专门跟进", types: [] },
        { text: "过后看到相关的小东西，会想留给对方", types: ["moon"] }
      ]
    },
    {
      id: "upset", scene: "自己心烦",
      title: "你自己正心烦，熟人来问你怎么了。哪种反应更像你？",
      options: [
        { text: "很想有个人陪一会儿，边聊边理清楚", types: ["lean"] },
        { text: "还不清楚怎么回事，想先自己待一会儿", types: ["deep"] },
        { text: "其实希望对方再关心一下，但不太想先开口", types: ["gloom"] },
        { text: "直接讲，是哪件事让我不痛快", types: ["trigger"] }
      ]
    },
    {
      id: "farewell", scene: "分别之后",
      title: "一个常见面的朋友要去外地住一阵。你最想怎么保持联系？",
      options: [
        { text: "约个大概的时间，定期聊一聊", types: ["gravity"] },
        { text: "平时遇到新鲜事就联系，不定时间", types: ["float"] },
        { text: "有两个人都喜欢的新东西，就发给对方", types: ["wave"] },
        { text: "想到以前一起去过的地方，就拍给对方看", types: ["moon"] }
      ]
    },
    {
      id: "praised", scene: "被夸了",
      title: "在意的人当面夸你，你最常有什么反应？",
      options: [
        { text: "大方接受，当面道谢", types: [] },
        { text: "顺着这个话题开个玩笑", types: ["play"] },
        { text: "当面有点不好意思，轻轻带过", types: ["prickly"] },
        { text: "当时反应不大，过后会自己回味", types: ["deep"] }
      ]
    },
    {
      id: "cared", scene: "被人惦记",
      title: "下面哪件事，最容易让你觉得对方惦记着你？",
      options: [
        { text: "答应下次一起做的事，过了很久还记得", types: ["gravity"] },
        { text: "发现我正犯难，过来帮了个忙", types: ["guard"] },
        { text: "把我随口提过的小喜好记在心里", types: ["moon"] },
        { text: "没什么特别的事，也常来找我聊聊", types: ["lean"] },
        { text: "看出我有点不好意思时，愿意给我留点余地", types: ["prickly"] }
      ]
    },
    {
      id: "memory", scene: "想起往事",
      title: "经过以前常和朋友去的地方，忽然想起一段往事。你更常怎么做？",
      options: [
        { text: "顺手告诉对方，我又经过这里了", types: ["moon"] },
        { text: "自己回想一会儿，未必会专门提起", types: ["deep"] }
      ]
    },
    {
      id: "activity", scene: "收到邀请",
      title: "熟人邀你去试个新活动。你一般先看什么，再决定去不去？",
      options: [
        { text: "这件事我俩是不是都真的感兴趣", types: ["wave"] },
        { text: "能不能先定好时间，把那天留出来", types: ["gravity"] },
        { text: "到时自己有没有空，有空就一起", types: ["float"] },
        { text: "要花多少钱、来回有多远", types: [] }
      ]
    },
    {
      id: "misread", scene: "有点误会",
      title: "朋友好像误会了你刚才的意思。你通常会先做什么？",
      options: [
        { text: "当面讲清楚我原本是什么意思", types: ["clear"] },
        { text: "理一理自己哪里没说清，再找个机会解释", types: ["deep"] },
        { text: "先把气氛弄轻松一点，再聊正事", types: ["play"] },
        { text: "不影响什么的小误会，我一般就让它过去", types: [] }
      ]
    },
    {
      id: "waiting", scene: "一起等人",
      title: "跟刚认识的人一起等朋友，还有十分钟。你通常会怎么打发？",
      options: [
        { text: "找找两个人有没有都喜欢的东西", types: ["wave"] },
        { text: "拿眼前一件有意思的事开个玩笑", types: ["play"] },
        { text: "先看看对方想不想聊，再决定开不开口", types: ["gloom"] },
        { text: "各自做会儿自己的事，安静等着也行", types: [] }
      ]
    },
    {
      id: "learning", scene: "一张合照",
      title: "朋友把你不喜欢的一张合照发了出去，你通常会怎么处理？",
      options: [
        { text: "马上请朋友换一张，或把它撤下来", types: ["trigger"] },
        { text: "等过一会儿，再决定要不要提", types: ["deep"] },
        { text: "先问问发给了谁，再决定要不要处理", types: ["clear"] },
        { text: "有点介意，但通常不会专门提这件事", types: [] }
      ]
    },
    {
      id: "after", scene: "别扭过后",
      title: "刚闹了点别扭，朋友又像平时一样找你。你通常会怎么处理？",
      options: [
        { text: "照实告诉对方，我心里还有点不舒服", types: ["trigger"] },
        { text: "先正常回消息，不过暂时不想说自己有多在意", types: ["prickly"] },
        { text: "先让自己缓缓，晚一点再回", types: ["deep"] },
        { text: "我通常已经不怎么介意了，会接着聊新话题", types: ["float"] }
      ]
    },
    {
      id: "invite", scene: "想做一件事",
      title: "看到一个想和朋友一起去的活动，你通常先做什么？",
      options: [
        { text: "大致想好怎么安排，再认真邀请", types: ["gravity"] },
        { text: "先提一嘴，看看对方会不会接着问", types: ["gloom"] },
        { text: "开个玩笑，把邀请顺势说出来", types: ["play"] },
        { text: "把那件事发给对方，先不点明是想一起去", types: ["prickly", "moon"] }
      ]
    },
    {
      id: "visit", scene: "头一回来",
      title: "朋友头一回来你住的地方找你，你最想提前做哪件事？",
      options: [
        { text: "把好找的路线发过去，省得对方绕路", types: ["guard"] },
        { text: "提前空出一段时间，好好陪对方逛逛", types: ["gravity"] },
        { text: "准备一样对方以前提过想吃的东西", types: ["moon"] },
        { text: "不特意安排，等见了面再说", types: ["float"] }
      ]
    },
    {
      id: "closer", scene: "变熟了",
      title: "和一个刚认识的人来往了几次，什么最让你觉得两个人变熟了？",
      options: [
        { text: "对方也开始主动来找我了", types: ["gloom"] },
        { text: "两个人已经有共同的爱好和笑点", types: ["wave"] },
        { text: "就算没什么大事，也会聊聊各自的近况", types: ["lean"] },
        { text: "需要帮忙时，会很自然地互相搭把手", types: ["guard"] }
      ]
    },
    {
      id: "kept", scene: "没说出口",
      title: "有件事当时没来得及说。什么时候你最容易重新提起？",
      options: [
        { text: "我已经想清楚，知道自己想表达什么了", types: ["deep"] },
        { text: "对方先提到了，我知道对方也想聊", types: ["gloom"] },
        { text: "看到相关的照片或东西，就顺便提起来", types: ["moon"] },
        { text: "想到时就直接再提，不太需要等机会", types: ["clear"] }
      ]
    },
    {
      id: "gift", scene: "准备小礼物",
      title: "打算给熟人捎一份小礼物，你通常凭什么来挑？",
      options: [
        { text: "对方平时正好用得上", types: ["guard"] },
        { text: "跟两个人的某段回忆有关系", types: ["moon"] },
        { text: "东西本身有点好笑，想看看对方收到时的反应", types: ["play"] },
        { text: "对方明确说过想要，不用我猜", types: ["clear"] }
      ]
    },
    {
      id: "private", scene: "被人问起",
      title: "别人问起一个对你挺重要的人，你一般愿意讲到什么程度？",
      options: [
        { text: "愿意直接说起自己为什么很在意这个人", types: ["clear"] },
        { text: "讲讲平常一起做什么，自己的心情就少说些", types: ["prickly"] },
        { text: "更想把这段感受留给自己慢慢想", types: ["deep"] },
        { text: "问得太细时，我会直接说哪些不想聊", types: ["trigger"] }
      ]
    },
    {
      id: "miss", scene: "很久没见",
      title: "一位在意的人最近总碰不上面，你最想念的通常是什么？",
      options: [
        { text: "有个人能随时说几句，哪怕都是些小事", types: ["lean"] },
        { text: "碰到不顺心的事，两个人能一起想办法", types: ["guard"] },
        { text: "碰上两个人都喜欢的东西，马上就有人能聊", types: ["wave"] },
        { text: "偶尔被对方主动惦记、问问近况", types: ["gloom"] }
      ]
    },
    {
      id: "leaving", scene: "结束聚会",
      title: "和在意的人一起玩了一天。到了分别的时候，哪种做法更像你？",
      options: [
        { text: "还想再见，趁道别先把下次约上", types: ["gravity"] },
        { text: "有点舍不得，告别时不太让人看出来", types: ["prickly"] },
        { text: "回去后把今天拍得最好的一张照片发过去", types: ["moon"] },
        { text: "回去发个只有两个人才懂的笑话", types: ["play", "wave"] },
        { text: "开心就好，我一般照常告别", types: [] }
      ]
    }
  ]
};
