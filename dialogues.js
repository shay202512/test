window.dialogueCards = (() => {
  const themes = {
    "旅行": {
      tip: "练习时先跟读英文，再遮住中文复述场景意思。",
      difficulty: "初中级",
      situations: [
        ["酒店入住", "hotel room", "酒店房间", "Could I check in now?", "我现在可以办理入住吗？", "Your room is ready on the eighth floor.", "您的房间已经准备好，在八楼。"],
        ["机场登机", "boarding gate", "登机口", "Which gate is Flight 218 boarding from?", "218航班在哪个登机口登机？", "It is boarding from Gate 16.", "在16号登机口登机。"],
        ["问路到车站", "subway station", "地铁站", "How can I get to the subway station?", "我怎么去地铁站？", "Go straight for two blocks and turn left.", "直走两个街区然后左转。"],
        ["出租车沟通", "address", "地址", "Could you take me to this address?", "你能带我去这个地址吗？", "Sure, it will take about twenty minutes.", "当然，大约需要二十分钟。"],
        ["购买车票", "ticket", "车票", "I would like a one-way ticket to Boston.", "我想买一张去波士顿的单程票。", "The next train leaves at nine thirty.", "下一班火车九点半出发。"]
      ],
      words: [["reservation", "/ˌrezərˈveɪʃn/", "预订；预约", "I made a reservation for two nights."], ["passport", "/ˈpæspɔːrt/", "护照", "Please keep your passport in a safe place."], ["boarding", "/ˈbɔːrdɪŋ/", "登机", "Boarding starts in twenty minutes."], ["destination", "/ˌdestɪˈneɪʃn/", "目的地", "What is your destination today?"], ["luggage", "/ˈlʌɡɪdʒ/", "行李", "My luggage is quite heavy."]]
    },
    "职场": {
      tip: "职场表达要清楚、礼貌、具体，时间和动作不要含糊。",
      difficulty: "中级",
      situations: [
        ["确认会议时间", "meeting", "会议", "Are we still meeting at three this afternoon?", "我们今天下午三点还开会吗？", "Yes, but the meeting room has changed.", "是的，不过会议室换了。"],
        ["汇报任务进度", "proposal", "方案", "How is the client proposal going?", "客户方案进展怎么样？", "I finished the outline and I am working on the budget.", "我完成了大纲，正在做预算。"],
        ["请求反馈", "feedback", "反馈", "Could you give me feedback on this draft?", "你能给我这份草稿一些反馈吗？", "Sure, I will review it after lunch.", "当然，我午饭后看。"],
        ["请同事帮忙", "deadline", "截止日期", "Could you help me check these numbers?", "你能帮我核对这些数字吗？", "No problem, I can do it before the deadline.", "没问题，我能在截止日期前完成。"],
        ["安排电话会议", "call", "电话会议", "Can we move the call to tomorrow morning?", "我们能把电话会议改到明天上午吗？", "That works for me.", "我这边可以。"]
      ],
      words: [["meeting", "/ˈmiːtɪŋ/", "会议；会面", "The meeting starts in ten minutes."], ["proposal", "/prəˈpoʊzl/", "方案；提案", "The proposal needs a clear timeline."], ["deadline", "/ˈdedlaɪn/", "截止日期", "The deadline is next Monday."], ["feedback", "/ˈfiːdbæk/", "反馈", "Thanks for your helpful feedback."], ["schedule", "/ˈskedʒuːl/", "日程；安排", "My schedule is full today."]]
    },
    "餐厅": {
      tip: "把 Could I have 和 What do you recommend 练熟，点餐会顺很多。",
      difficulty: "初级",
      situations: [
        ["点餐与推荐", "menu", "菜单", "Could I have a menu, please?", "请给我一份菜单好吗？", "Of course. What kind of food do you like?", "当然。你喜欢哪类食物？"],
        ["结账和打包", "check", "账单", "Could we have the check, please?", "请给我们账单好吗？", "Sure. Would you like to pay by card or cash?", "当然。您想刷卡还是付现金？"],
        ["询问口味", "spicy", "辣的", "Is this dish very spicy?", "这道菜很辣吗？", "It is a little spicy, but we can make it mild.", "有点辣，但我们可以做清淡一点。"],
        ["预订座位", "table", "桌位", "I would like to book a table for two.", "我想订一张两人桌。", "We have a table available at seven.", "七点有桌位。"],
        ["更换饮品", "drink", "饮品", "Could I change my drink to iced tea?", "我可以把饮品换成冰茶吗？", "Yes, I will update your order.", "可以，我会更新您的订单。"]
      ],
      words: [["menu", "/ˈmenjuː/", "菜单", "The menu has many local dishes."], ["recommend", "/ˌrekəˈmend/", "推荐", "Can you recommend a good restaurant nearby?"], ["check", "/tʃek/", "账单；检查", "May I have the check, please?"], ["spicy", "/ˈspaɪsi/", "辛辣的", "This soup is too spicy for me."], ["order", "/ˈɔːrdər/", "订单；点餐", "I would like to change my order."]]
    },
    "购物": {
      tip: "购物时多用 Do you have 和 Could I try，表达自然又礼貌。",
      difficulty: "初级",
      situations: [
        ["询问尺码", "size", "尺码", "Do you have this jacket in a medium?", "这件夹克有中号吗？", "Let me check. What color would you like?", "我查一下。你想要什么颜色？"],
        ["询问折扣", "discount", "折扣", "Is this bag on sale today?", "这个包今天打折吗？", "Yes, it is twenty percent off.", "是的，八折。"],
        ["退换商品", "receipt", "收据", "I would like to return this sweater.", "我想退这件毛衣。", "Do you have the receipt with you?", "您带收据了吗？"],
        ["寻找商品", "aisle", "通道", "Where can I find batteries?", "我在哪里能找到电池？", "They are in aisle five.", "在五号通道。"],
        ["询问库存", "stock", "库存", "Do you have this in black?", "这个有黑色的吗？", "We have one left in stock.", "库存还剩一件。"]
      ],
      words: [["jacket", "/ˈdʒækɪt/", "夹克；外套", "This jacket is warm but light."], ["medium", "/ˈmiːdiəm/", "中号的；中等的", "I usually wear a medium."], ["discount", "/ˈdɪskaʊnt/", "折扣", "Can I use this discount code?"], ["receipt", "/rɪˈsiːt/", "收据", "Please keep your receipt."], ["stock", "/stɑːk/", "库存", "The item is back in stock."]]
    },
    "校园": {
      tip: "校园口语里 Would you mind 是很实用的委婉请求。",
      difficulty: "中级",
      situations: [
        ["借课堂笔记", "notes", "笔记", "Would you mind sharing your notes from yesterday's class?", "你介意分享一下昨天课上的笔记吗？", "Not at all. I can send you a photo after lunch.", "不介意。我午饭后可以发照片给你。"],
        ["小组作业分工", "project", "项目", "How should we divide the group project?", "我们应该怎么分配小组作业？", "I can be in charge of the introduction.", "我可以负责引言部分。"],
        ["询问作业要求", "assignment", "作业", "When is the assignment due?", "作业什么时候截止？", "It is due next Friday.", "下周五截止。"],
        ["图书馆借书", "library card", "借书卡", "Can I borrow this book with my library card?", "我可以用借书卡借这本书吗？", "Yes, you can keep it for two weeks.", "可以，你可以借两周。"],
        ["课堂提问", "question", "问题", "Could you explain this point again?", "您能再解释一下这一点吗？", "Sure, let's look at another example.", "当然，我们看另一个例子。"]
      ],
      words: [["share", "/ʃer/", "分享", "Can you share the file with me?"], ["assignment", "/əˈsaɪnmənt/", "作业；任务", "The assignment is due tomorrow."], ["deadline", "/ˈdedlaɪn/", "截止日期", "The deadline is next Monday."], ["explain", "/ɪkˈspleɪn/", "解释", "Can you explain the rule?"], ["library", "/ˈlaɪbreri/", "图书馆", "I study in the library after class."]]
    },
    "社交": {
      tip: "邀约时先问 Are you free，再给出清楚的活动和时间。",
      difficulty: "初中级",
      situations: [
        ["周末邀约", "cafe", "咖啡馆", "Are you free this Saturday afternoon?", "你这个星期六下午有空吗？", "I think so. What's up?", "应该有。怎么了？"],
        ["初次见面寒暄", "new here", "新来的", "Hi, I am Kevin. Nice to meet you.", "你好，我是Kevin。很高兴认识你。", "Nice to meet you too. Are you new here?", "我也很高兴认识你。你是新来的吗？"],
        ["介绍朋友", "friend", "朋友", "This is my friend Anna.", "这是我的朋友Anna。", "Hi Anna, I have heard a lot about you.", "你好Anna，我听说过你很多事。"],
        ["接受邀请", "invite", "邀请", "Thanks for inviting me to dinner.", "谢谢你邀请我吃晚饭。", "I am glad you could come.", "很高兴你能来。"],
        ["结束聊天", "keep in touch", "保持联系", "It was great talking with you.", "和你聊天很开心。", "Same here. Let's keep in touch.", "我也是。我们保持联系。"]
      ],
      words: [["free", "/friː/", "有空的；免费的", "Are you free after work?"], ["invite", "/ɪnˈvaɪt/", "邀请", "Thanks for inviting me."], ["meet", "/miːt/", "见面；认识", "Nice to meet you."], ["chat", "/tʃæt/", "聊天", "We had a short chat."], ["contact", "/ˈkɑːntækt/", "联系", "Let's stay in contact."]]
    },
    "健康": {
      tip: "描述症状时说具体位置、持续时间和严重程度。",
      difficulty: "中级",
      situations: [
        ["描述身体不适", "sore throat", "喉咙痛", "I have had a sore throat since yesterday.", "我从昨天开始喉咙痛。", "Do you also have a fever or a cough?", "你还有发烧或咳嗽吗？"],
        ["预约看医生", "appointment", "预约", "I would like to make an appointment with Dr. Smith.", "我想预约Smith医生。", "What seems to be the problem?", "您哪里不舒服？"],
        ["药店买药", "medicine", "药", "Do you have anything for a headache?", "有治疗头痛的药吗？", "This medicine may help, but follow the directions.", "这个药可能有帮助，但请按说明服用。"],
        ["健身咨询", "exercise", "运动", "How often should I exercise each week?", "我每周应该运动几次？", "Three times a week is a good start.", "每周三次是不错的开始。"],
        ["说明过敏", "allergy", "过敏", "I am allergic to peanuts.", "我对花生过敏。", "Thanks for telling me. I will note that.", "谢谢告知，我会记录下来。"]
      ],
      words: [["sore throat", "/sɔːr θroʊt/", "喉咙痛", "A sore throat can make it hard to speak."], ["fever", "/ˈfiːvər/", "发烧", "He stayed home because he had a fever."], ["appointment", "/əˈpɔɪntmənt/", "预约", "I have a dentist appointment today."], ["medicine", "/ˈmedɪsɪn/", "药", "Take this medicine after meals."], ["allergy", "/ˈælərdʒi/", "过敏", "She has a food allergy."]]
    },
    "日常": {
      tip: "日常口语要短、准、自然，先把高频句型练到能脱口而出。",
      difficulty: "初级",
      situations: [
        ["询问路线", "subway station", "地铁站", "Excuse me, how can I get to the subway station?", "打扰一下，我怎么去地铁站？", "Go straight for two blocks, then turn left.", "直走两个街区，然后左转。"],
        ["邻居借东西", "charger", "充电器", "Could I borrow your charger for an hour?", "我可以借你的充电器用一个小时吗？", "Sure. What kind of phone do you have?", "当然。你用的是什么手机？"],
        ["预约维修", "repair", "维修", "My kitchen light is not working.", "我厨房的灯坏了。", "We can send someone this afternoon.", "我们今天下午可以派人过去。"],
        ["接电话留言", "message", "留言", "May I take a message?", "我可以帮您留言吗？", "Please ask him to call me back.", "请让他给我回电话。"],
        ["谈论天气", "weather", "天气", "It looks like it is going to rain.", "看起来要下雨了。", "Yes, you should take an umbrella.", "是的，你应该带把伞。"]
      ],
      words: [["borrow", "/ˈbɑːroʊ/", "借入", "Can I borrow your pen?"], ["charger", "/ˈtʃɑːrdʒər/", "充电器", "I left my charger at home."], ["repair", "/rɪˈper/", "修理；维修", "The repair will take one hour."], ["message", "/ˈmesɪdʒ/", "消息；留言", "Can I leave a message?"], ["umbrella", "/ʌmˈbrelə/", "雨伞", "Take an umbrella with you."]]
    }
  };

  const openers = [
    ["Excuse me, I need some help with", "打扰一下，我需要一点帮助，关于"],
    ["Hi, I have a quick question about", "你好，我有一个关于……的小问题"],
    ["Could you help me with", "你能帮我处理一下……吗"],
    ["I would like to ask about", "我想问一下关于"],
    ["Can you tell me more about", "你能多告诉我一些关于……的信息吗"]
  ];
  const replies = [
    ["Of course. What would you like to know?", "当然。你想了解什么？"],
    ["Sure. Let me check that for you.", "当然。我帮你查一下。"],
    ["No problem. I can explain it step by step.", "没问题。我可以一步一步解释。"],
    ["Yes, I can help with that.", "可以，我能帮忙。"],
    ["Certainly. Here is what you need to know.", "当然。下面是你需要知道的。"]
  ];
  const followUps = [
    ["That helps a lot. Could you repeat the last part?", "这很有帮助。你能重复最后一部分吗？"],
    ["Thanks. Is there anything else I should prepare?", "谢谢。还有什么我应该准备的吗？"],
    ["Great. How long does it usually take?", "很好。通常需要多久？"],
    ["I see. Could you give me an example?", "我明白了。你能给我一个例子吗？"],
    ["Thanks for explaining. I feel clearer now.", "谢谢你的解释。我现在清楚多了。"]
  ];
  const closers = [
    ["You're welcome. Let me know if you need anything else.", "不客气。如果还需要别的，请告诉我。"],
    ["Sure. I will write it down for you.", "当然。我会帮你写下来。"],
    ["It usually takes about ten to twenty minutes.", "通常需要十到二十分钟。"],
    ["Yes, I will show you a simple example.", "可以，我给你看一个简单例子。"],
    ["Glad to help. Have a good day.", "很高兴帮到你。祝你今天愉快。"]
  ];

  function pick(list, index) {
    return list[index % list.length];
  }

  function makeCard(themeName, config, index) {
    const situation = pick(config.situations, index);
    const opener = pick(openers, index);
    const reply = pick(replies, index + 1);
    const followUp = pick(followUps, index + 2);
    const closer = pick(closers, index + 3);
    const words = [
      pick(config.words, index),
      pick(config.words, index + 1),
      pick(config.words, index + 2)
    ];
    const number = String(index + 1).padStart(3, "0");
    return {
      theme: themeName,
      title: `${situation[0]} ${number}`,
      difficulty: config.difficulty,
      tip: config.tip,
      lines: [
        ["A", `${opener[0]} ${situation[1]}.`, `${opener[1]} ${situation[2]}。`],
        ["B", reply[0], reply[1]],
        ["A", index % 2 === 0 ? situation[3] : followUp[0], index % 2 === 0 ? situation[4] : followUp[1]],
        ["B", index % 2 === 0 ? situation[5] : closer[0], index % 2 === 0 ? situation[6] : closer[1]]
      ],
      words
    };
  }

  return Object.entries(themes).flatMap(([themeName, config]) => {
    return Array.from({ length: 120 }, (_, index) => makeCard(themeName, config, index));
  });
})();
