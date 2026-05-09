export type Language = 'en' | 'zh';

export const translations = {
  en: {
    nav: {
      drawBoat: "Draw a Boat",
      submitStory: "Submit a Story",
      timeline: "Timeline",
      record: "Historical Record",
      return: "Return to Harbour",
      archive: "Hong Kong Stories Archive",
      visualLayer: "[ Victoria Harbour Visual Layer ]",
      langToggle: "EN / 繁",
      back: "Back to Workspace"
    },
    modal: {
      workshop: "Boat Workshop",
      surface: "Drawing Surface",
      analyzing: "Analyzing your boat...",
      success: "Great Boat!",
      probability: "Ship realism Probability",
      messageLabel: "Leave a message for the harbour (optional)",
      placeholder: "Share a wish or a memory...",
      locationLabel: "Select location (optional)",
      clear: "Clear Canvas",
      analyze: "Test your ship",
      cancel: "Cancel",
      setSail: "Set Sail"
    },
    card: {
      title: "Boat Memory",
      interceptedTitle: "Intercepted Message",
      origin: "Origin",
      message: "Message",
      defaultMessage: "A silent wish for the harbour..."
    },
    locations: {
      "Hong Kong": "Hong Kong",
      "United Kingdom": "United Kingdom",
      "Canada": "Canada",
      "Australia": "Australia",
      "United States": "United States",
      "Singapore": "Singapore",
      "Other": "Other"
    },
    eras: {
      "1841": "City Origin",
      "1898": "Expansion",
      "2012": "THE AWAKENING",
      "2014": "THE UMBRELLA MOVEMENT",
      "2019": "THE HONG KONG DUNKIRK",
      "2025": "The Support Depot"
    },
    archival: {
      comingSoon: "This story is still being archived. Check back soon.",
      finalThought: "The weight of these small things...",
      clickPrompt: "Search the workspace...",
      enterBtn: "[ ENTER THE ARCHIVE ]"
    },
    iteration: {
      phase1: {
        text: "Urgency demands action. When the incident occurred at Wang Fuk Court, the community's immediate response was a shared Google Sheet. Within minutes, hundreds of anonymous cursors filled the cells. Neighbors logging safe statuses, checking on each other, and sharing real-time updates. It was a beautiful display of unity. However, the platform quickly reached its technical limits under the sheer volume of a neighborhood coming together."
      },
      phase2: {
        text: "Hong Kongers are proactive engineers. Seeing the spreadsheet reach its maximum capacity, a local developer opened a terminal. Leveraging AI, they designed, compiled, and deployed a custom 'Safe Reporting App' in exactly 30 minutes while the situation was still unfolding outside. Massive amounts of raw data were instantly translated into a clean, highly stable, and scalable interface."
      },
      phase3: {
        text: "From a rapid spreadsheet to a dedicated tool in just half an hour. But the evolution kept moving forward. Over the next few hours, the app was continuously refined. New features were pushed, localized maps were integrated, and verification systems were added. It became a highly efficient information net woven by the community, for the community—proof that our greatest infrastructure has always been each other."
      },
      labels: {
        hold: "[ HOLD TO ITERATE ]",
        compiling: "[ COMPILING... ]",
        deploying: "[ DEPLOYING... ]",
        return: "[ RETURN TO TIMELINE ]"
      }
    },
    timeline: {
      year2025: {
        subLabel1: "THE SUPPORT DEPOT",
        subLabel2: "THE DIGITAL NET"
      },
      year2019: {
        subLabel1: "THE RED SEA",
        subLabel2: "THE HK DUNKIRK"
      }
    },
    story2025: {
      "sub": "A TETHER IN THE DARK",
      "intro": "Though the city moves forward, nearly 2,000 people remain frozen in time. Between the free and the confined lies a vast ocean of silence, bridged only by ten-page letters and meticulously sourced supplies. Here, the simple act of sending a package becomes a quiet, relentless rebellion against forgetting.",
      "enterBtn": "[ ENTER THE WORKSPACE ]"
    },
    story2025Net: {
      "sub": "NETWORK WOVEN IN MINUTES",
      "intro": "When an emergency arises, Hong Kongers do not wait for solutions; they engineer them. Between the first alert and the arrival of help lies a window of pure, collective action. What began as a simple shared spreadsheet—hundreds of anonymous cursors moving in unison to log the safety of neighbors—was rapidly forged into a dedicated, community-built application in exactly thirty minutes. Here, technology is not just lines of code; it is the ultimate expression of mutual aid and the relentless speed of a neighborhood protecting its own.",
      "enterBtn": "[ ENTER THE NETWORK ]"
    },
    intro2012: {
      "sub": "THE AWAKENING OF A GENERATION",
      "intro": "In the sweltering heat of late summer, tents began to blossom on the concrete of Civic Square. A generation, still in their school uniforms, decided that their minds belonged to themselves. What started as a student hunger strike evolved into a sea of black shirts, proving that the youngest among us could stand as the strongest shield for the city's future.",
      "enterBtn": "[ ENTER THE SQUARE ]"
    },
    focus: {
      instruction: "[ DRAG TO PULL FOCUS ]",
      body: "They tried to blur the truth with a pre-written script, filling the air with noise and absolute answers. But a generation decided to look closer. By stepping into Civic Square, the youth cleared the static. They forced the city to focus on what truly mattered: the absolute right to own your own mind."
    },
    umbrella: {
      instruction: "[ DRAG UP TO SHIELD ]",
      body: "September 28, 2014. When the first canisters of tear gas fell on Harcourt Road, the world expected the crowd to scatter. Instead, a sea of yellow bloomed. Ordinary rain gear transformed into shields. Standing in the suffocating smoke, citizens raised their umbrellas not just against the sting of the gas, but against the erosion of their promises. It was the day a fragile canopy held up the sky."
    },
    intro2014: {
      "sub": "THE BLOOMING OF YELLOW",
      "intro": "When the tear gas fell like rain, ordinary citizens raised their umbrellas. Overnight, major thoroughfares transformed from arteries of commerce into sprawling canvases of protest and art. For 79 days, the occupied streets became a makeshift village built on mutual respect and the collective yearning for universal suffrage.",
      "enterBtn": "[ OPEN THE UMBRELLA ]"
    },
    intro2019: {
      "sub": "THE HIGHWAY OF HOPE",
      "intro": "As transit lines shut down and thousands were stranded on the island, a miraculous fleet assembled. Private cars, taxis, and goods vans formed an endless river of headlights speeding toward the airport. Strangers became 'school bus drivers,' risking everything to bring the stranded home safely. It was a modern-day Dunkirk, a profound testament to the vow that no one gets left behind.",
      "enterBtn": "[ JOIN THE CONVOY ]"
    },
    introRedSea: {
      "sub": "MIRACLE AT HARCOURT ROAD",
      "intro": "In June 2019, during a march of nearly two million people, an ambulance needed to pass through a completely packed Harcourt Road. Without any instructions, the massive crowd parted instantly and perfectly, like the \"Red Sea,\" then closed back up once the ambulance passed. It became a global symbol of Hong Kongers' respect for life and civil order.",
      "enterBtn": "[ OPEN THE PATH ]",
      "success": "The road opens, not by command, but by conscience. As the ambulance disappears into the distance, a life is delivered safely to the hospital—saved by the silent coordination of two million hearts beating as one. The 'Red Sea' closes, but the warmth of that collective mercy lingers on the pavement."
    },
    dunkirk: {
      title: "THE CROSSROADS",
      back: "[ BACK TO ROLES ]",
      roles: {
        hider: { title: "THE HIDER", sub: "市民 - 隱匿者" },
        walker: { title: "THE WALKER", sub: "市民 - 步行者" },
        driver: { title: "THE DRIVER", sub: "義載司機 - 校巴營辦商" }
      },
      hider: {
        text: "In a space meant for four, thirty of us stood in silence. Outside, the world was searchlights and sirens; inside, it was the warmth of a stranger who opened her door without a second thought. I became the bridge, my phone a lifeline, matching every beating heart in this room to a car waiting in the dark. We watched the screens as the figures below vanished into the night, realizing that a home is anywhere someone keeps the light on for you.",
        chat: ["At Block 4, 3 seats left.", "We have 5 cars arriving.", "Everyone is safe."]
      },
      walker: {
        text: "The airport was behind us, and the city felt a lifetime away. My legs were heavy, the highway stretching into an infinite shadow. But then, the horizon changed. One pair of headlights became ten, then a hundred, then a thousand. A river of light was flowing toward us, breaking the stillness of the bridge. Total strangers were driving into the unknown just to ensure we wouldn't have to walk the long road alone.",
        holdBtn: "[ HOLD TO WALK ]"
      },
      driver: {
        text: "Seven hours on the road, crawling from Tung Chung to Yuen Long. My GPS was a sea of red, but the air inside the car was filled with a quiet, newfound resolve. Looking at the three tired faces in my mirror, I realized my life had changed. We, the older generation, were no longer just observers. As long as they are on the road, I will be behind the wheel. We would share the wait, the fatigue, and the hope, all the way home.",
        fragments: ["Seven hours on the road...", "...I won't let you walk alone.", "We go home together."]
      }
    },
    history2025: {
      radioItem: {
        title: "Approved Radio"
      },
      mmsCard: {
        headline: "The Weight of a Wrapper",
        body: "A packet of M&M's, returned by the guards. The wrapper design changed, so it no longer matches the approved list. Now we must hunt for the old packaging."
      },
      letterCard: {
        headline: "A Window Made of Paper",
        body: "A letter covered in pasted photos and clippings. Exactly ten pages. One page over the limit and it's rejected. It's their only window to the outside."
      },
      radioCard: {
        headline: "Sustenance in the Dead of Night",
        body: "Behind the high walls, a radio is the only \"spiritual sustenance\" connecting inmates to the outside world and filling the endless, lonely nights. However, this fragile lifeline is heavily restricted. The Correctional Services Department enforces strict rules: families cannot simply mail or bring a radio in. Inmates must first apply through the Welfare Officer. Only after approval can families pay at the visiting room counter, allowing the institution to purchase a specific, pre-approved model from designated vendors. These radios must use earphones and strictly lack any recording or internet capabilities. This small plastic box is more than just a device; it is their only signal, pressed against the iron bars, that the world hasn't forgotten them."
      },
      magazineCard: {
        headline: "Scissors, Tape, and Longing",
        body: "A handmade 'picture book' crafted by taking advantage of the 10-page letter rule. Supporters carefully paste custom visuals—like photos of Japanese girls—onto the allowed pages, just to bring them a little joy inside. Softcore pictures are permitted, but anything deemed 'overly explicit' is immediately confiscated. Finding the exact acceptable balance is a stressful monthly guessing game."
      },
      clothingCard: {
        headline: "The Last Defense Against the Heat",
        body: "Summer in prison is like a windless iron box. This is a battle against the heat. In the suffocating cells, this thin layer of cotton is the only buffer against severe heat rash. According to the rules, hand-in undershirts must be pure white, 100% cotton, crew neck, with no pockets, logos, or metal zippers. Families stand in front of store shelves, rubbing the fabric and constantly checking the labels. If they buy the wrong blend, the clothing is rejected at the gate, meaning the person inside has to endure another week of sweltering humidity."
      }
    },
    stories: {
      "1841": "The Union Jack is raised at Possession Point. Victoria Harbour begins its transformation from a quiet pirate-haunted anchorage into the beating heart of global trade. The salt air carries the scent of cedar and empire.",
      "1898": "The boundaries push outward. New Territories are leased, and the city swells as steamships replace wooden junks. The skyline begins its ascent, a forest of brick and teak reflecting in the deep green waters.",
      "1941": "Shadows fall across the harbour. Three years and eight months of silence. The lights of the Peak go out, and the water becomes a quiet witness to the resilience of a people forged in the crucible of conflict.",
      "1970": "The neon age arrives. Factories hum in Kwun Tong, and the first cross-harbour tunnel connects the twin cities. Music from open windows mixes with the roar of jets descending into Kai Tak.",
      "1997": "A historic night under the rain. The final departure from Queen's Pier. A city pauses between two worlds, the harbour reflecting a kaleidoscope of fireworks and the weight of a thousand shifting memories.",
      "placeholder": "This year holds memories yet to be rediscovered in the depths of the harbour."
    },
    submit: {
      title: "THE UNWRITTEN RECORD",
      prompt: "History is not only written by the victors; it is held in the quiet memories of the people. What did you leave behind? What did you keep?",
      placeholder: "(Place your memory here. After being gently curated/sorted, it will transform into a page of this interactive timeline. It can be a street corner, a specific date, or a feeling. It will remain anonymous.)",
      sliderInstruction: "Slide to fold and cast into the water ➔",
      cancel: "[ RETURN TO SHORE ]",
      successTitle: "MEMORY CAST",
      successMessage: "Your story has been received and sent for review. Once verified, your voice will remain in the collective timeline."
    },
    onboarding: {
      title: "A Living Archive",
      body: "Welcome to Victoria Harbour—not just a waterway, but a constant repository of memories, collective action, and resilience. Here, history is not a static record; it flows and evolves with the tide.",
      step1: "Timeline: Navigate through key moments of the city's awakening.",
      step2: "Vessels: Draw a boat to leave your own message in the digital sea.",
      step3: "Witness: Click on floating memories to explore untold stories.",
      action: "[ BEGIN THE JOURNEY ]"
    },
    reminder: {
      title: "A Gentle Reminder",
      body: "The following space contains depictions of intense social events. Please prioritize your mental health as you navigate this archive."
    },
    trauma: {
      logFeelings: "LOG MY FEELINGS",
      needToRest: "TAKE A BREAK",
      close: "[ CLOSE ]",
      keepPrivate: "KEEP PRIVATE",
      addToCollective: "ADD TO COLLECTIVE LOG",
      horizon: "THE HORIZON",
      emotionLogTitle: "PULSE GRID: EMOTION LOG",
      decompressionTitle: "WIND DOWN ROOM",
      gatekeeper: {
        setupTitle: "SENSORY GATEKEEPER",
        initiateBtn: "[ INITIATE REST ]",
        stopBtn: "[ STOP EARLY ]",
        cancelBtn: "[ CANCEL ]",
        timeLabel: "DURATION",
        themes: {
          breathe: "BREATHE",
          sea: "THE SEA",
          country: "THE COUNTRY",
          city: "THE CITY"
        }
      },
      quadrants: {
        highUnpleasant: {
          label: "High Energy / Unpleasant",
          words: ["Anxious", "Angry", "Frustrated", "Overwhelmed", "Stressed"]
        },
        highPleasant: {
          label: "High Energy / Pleasant",
          words: ["Proud", "Hopeful", "Inspired", "Energized", "Joyful"]
        },
        lowUnpleasant: {
          label: "Low Energy / Unpleasant",
          words: ["Exhausted", "Grieving", "Lonely", "Sad", "Numb"]
        },
        lowPleasant: {
          label: "Low Energy / Pleasant",
          words: ["Reflective", "Calm", "Peaceful", "Grateful", "Balanced"]
        }
      }
    }
  },
  zh: {
    nav: {
      drawBoat: "畫一隻船",
      submitStory: "分享故事",
      timeline: "歷史時間軸",
      record: "歷史記錄",
      return: "返回海港",
      archive: "香港故事檔案館",
      visualLayer: "[ 維多利亞港視覺層 ]",
      langToggle: "繁 / EN",
      back: "返回工作台"
    },
    modal: {
      workshop: "船隻工作室",
      surface: "繪圖板",
      analyzing: "正在分析你的船..",
      success: "好船！",
      probability: "船隻像真度",
      messageLabel: "給海港留個言（選填）",
      placeholder: "分享一個願望或記憶...",
      locationLabel: "選擇所在地（選填）",
      clear: "清除畫布",
      analyze: "分析船隻",
      cancel: "取消",
      setSail: "揚帆啟航"
    },
    card: {
      title: "船隻記憶",
      interceptedTitle: "截獲訊息",
      origin: "來源地",
      message: "訊息",
      defaultMessage: "海港中的一片沈默..."
    },
    locations: {
      "Hong Kong": "香港",
      "United Kingdom": "英國",
      "Canada": "加拿大",
      "Australia": "澳洲",
      "United States": "美國",
      "Singapore": "新加坡",
      "Other": "其他"
    },
    eras: {
      "1841": "開埠",
      "1898": "拓展",
      "2012": "時代覺醒",
      "2014": "雨傘運動",
      "2019": "港版敦克爾克",
      "2025": "黑暗中的繫繩"
    },
    archival: {
      comingSoon: "這個故事仍在建檔中，請稍後再來。",
      finalThought: "這些微小事物的重量...",
      clickPrompt: "搜查工作台...",
      enterBtn: "[ 進入檔案庫 ]"
    },
    iteration: {
      phase1: {
        text: "緊急關頭需要迅速行動。當大埔宏福苑發生突發事件時，街坊的第一反應是建立一個共用 Google 試算表。短短數分鐘內，數百個匿名游標充滿了儲存格。鄰居們記錄著報平安的訊息，互相照應。這展現了動人的團結力量。然而，在整個社區龐大的流量湧入下，平台很快就達到了技術上的運作極限。"
      },
      phase2: {
        text: "香港人總是主動創造解方。看到試算表達到容量上限，一位本地程式設計師打開了終端機。借助 AI 的力量，在外部情況仍在發展的短短半小時內，一個客製化的「報平安 App」完成編寫、編譯並上線。龐大的原始數據瞬間被轉化為乾淨、高度穩定且具備擴充性的介面。"
      },
      phase3: {
        text: "半小時內，從迅速建立的試算表進化成專屬的應用程式。但這場技術進化仍在持續。在接下來的幾個小時裡，App 不斷進行優化。推送新功能、整合本地地圖、加入驗證機制。這最終成為一張由街坊為街坊編織的高效資訊網——這證明了，我們最強大的基礎設施，一直都是彼此。"
      },
      labels: {
        hold: "[ 長按以升級系統 ]",
        compiling: "[ 製作中... ]",
        deploying: "[ 更新中... ]",
        return: "[ 返回時間軸 ]"
      }
    },
    timeline: {
      year2025: {
        subLabel1: "黑暗中的繫繩",
        subLabel2: "港人自救"
      },
      year2019: {
        subLabel1: "再現分紅海",
        subLabel2: "香港敦克爾克"
      }
    },
    story2025: {
      "sub": "黑暗中的繫繩",
      "intro": "儘管這座城市不斷向前，近兩千名人卻被凍結在時間裡。在自由與囚禁之間，橫跨著一片死寂的汪洋，唯有靠著十頁紙的信件與四處搜刮的物資來築起橋樑。在這裡，寄出一個包裹這件微小的事，成了對『遺忘』最無聲而堅韌的反抗。",
      "enterBtn": "[ 進入空間 ]"
    },
    story2025Net: {
      "sub": "分鐘內織就的網絡",
      "intro": "當突發事件發生時，香港人從不坐等解方，而是選擇自己創造。在警報初響與救援抵達之間，存在著一段純粹且集結眾人之力的行動時刻。一開始，那只是一個簡單的共用試算表——數百個匿名游標以同一步伐移動，記錄著街坊的安全；但在短短三十分鐘內，它被迅速編譯成一個由社區主導的專屬應用程式。在這裡，科技不僅僅是程式碼；它是守望相助的極致展現，也是一個社區為了保護彼此而展現出的不屈速度。",
      "enterBtn": "[ 進入網絡 ]"
    },
    intro2012: {
      "sub": "一個世代的覺醒",
      "intro": "在夏末的酷暑中，一頂頂帳篷在公民廣場的水泥地上如花般綻放。穿著校服的年輕一代，決定自己捍衛獨立思考的權利。從學生的絕食抗議開始，最終匯聚成一片黑衣的海洋，證明了這座城市中最年輕的生命，也能成為守護未來最堅實的盾牌。",
      "enterBtn": "[ 進入廣場 ]"
    },
    focus: {
      instruction: "[ 拖動以對焦 ]",
      body: "他們試圖用預先寫好的劇本模糊真相，讓空氣中充斥著雜音與絕對的答案。但這一個世代決定看清一切。年輕人踏入公民廣場，排除了干擾，迫使整座城市將焦點對準真正重要的事物：擁有獨立思想的絕對權利。"
    },
    umbrella: {
      instruction: "[ 向上滑動以抵擋 ]",
      body: "2014年9月28日。當第一枚催淚彈落在夏慤道時，全世界都以為人群會就此散去。然而，一片黃色之海卻在煙霧中綻放。尋常的雨具化作了盾牌。在令人窒息的濃煙中，市民撐起雨傘，不只是為了抵擋刺痛的氣體，更是為了抵抗承諾的崩壞。在那一天，一把把脆弱的傘，撐起了一整片天空。"
    },
    intro2014: {
      "sub": "黃傘的綻放",
      "intro": "當催淚彈如雨落下，平凡的市民撐起了手中的雨傘。一夜之間，繁華的主幹道從商業的動脈，化作了抗爭與藝術的畫布。在 79 天裡，被佔領的街道成為了一個基於互相尊重與對真普選共同渴望而建立的臨時村落。",
      "enterBtn": "[ 撐開雨傘 ]"
    },
    intro2019: {
      "sub": "希望的公路",
      "intro": "當交通命脈被切斷，數以千計的市民受困於大嶼山時，一支奇蹟般的車隊集結了。私家車、的士和客貨車匯聚成一條看不見盡頭的車頭燈之河，向著機場飛馳。素未謀面的陌生人化身為「校巴司機」，不顧一切地接載被困者平安回家。這是一場現代版的敦克爾克大行動，也是對「齊上齊落」最深刻的實踐。",
      "enterBtn": "[ 進入隊伍 ]"
    },
    introRedSea: {
      "sub": "夏慤道的奇蹟",
      "intro": "2019 年 6 月，在一次近二百萬人的遊行中，一輛救護車需要駛經完全擠滿的夏慤道。在沒有任何指示的情況下，密密麻麻的人群瞬間如同「紅海」般完美地向兩側分開，待救護車過後又迅速合上。這幕成為了全球矚目的畫面，展現了香港人對生命的尊重與極高的公民秩序。",
      "enterBtn": "[ 開啟通道 ]",
      "success": "道路的開闢，無關指令，只關乎良知。隨著救護車消失在遠方，一個生命在兩百萬顆如一躍動的心跳守護下平安抵達醫院。『紅海』即便合攏，那份眾志成城的溫柔仍迴盪在街道之中。"
    },
    dunkirk: {
      title: "十字路口",
      back: "[ 返回角色選擇 ]",
      roles: {
        hider: { title: "隱匿者", sub: "市民 - 隱匿者" },
        walker: { title: "步行者", sub: "市民 - 步行者" },
        driver: { title: "義載司機", sub: "義載司機 - 校巴營辦商" }
      },
      hider: {
        text: "在一個僅容四人的空間裡，我們三十個人靜默佇立。窗外是搜查燈與警笛，室內是一位陌生人毫不猶豫敞開大門後的溫情。我成為了那座橋樑，手機成了救生索，將房裡的每一顆心跳與黑夜中等待的車輛連繫起來。我們看著螢幕，見證街上的身影消失在夜色中，並意識到：只要有人為你留一盞燈，哪裡都是家。",
        chat: ["4座，還有2個位。", "有5輛車正趕來。", "所有人接載完成，安全。"]
      },
      walker: {
        text: "機場已在身後，城市卻似在千里之外。雙腿如灌鉛般沉重，公路延伸進無盡的陰影。然而，地平線改變了。一對車頭燈變成了十對，百對，千對。一條光之河正向我們湧來，劃破了大橋的寂靜。素未謀面的陌生人駛向未知，只為了確保我們不必獨自走過這段漫長的路。",
        holdBtn: "[ 保持步伐 ]"
      },
      driver: {
        text: "從東涌到元朗，在路上蠕行了七個小時。導航是一片象徵擁堵的深紅，但車內的空氣卻充滿了寧靜而堅定的力量。看著後視鏡裡三張疲憊的臉孔，我意識到我的人生改變了。我們這年長的一代不再只是旁觀者。只要他們還在路上，我也會握緊方向盤。我們一同等待，一同疲累，也一同帶著希望，直到抵達家門。",
        fragments: ["在路上折騰了七小時...", "...我不會讓你們獨自走路。", "我們一起回家。"]
      }
    },
    history2025: {
      radioItem: {
        title: "認可收音機"
      },
      mmsCard: {
        headline: "包裝紙上的重量",
        body: "一包被懲教退回的 M&M's。因為廠方改了包裝設計，不再符合認可清單。現在又要四處『撲』舊包裝了。"
      },
      letterCard: {
        headline: "紙造的窗戶",
        body: "精心貼滿照片和剪報的信。不多不少剛好十頁。超出一頁都會被退回。這是他們看見外面世界的唯一窗口。"
      },
      radioCard: {
        headline: "深夜的精神寄託",
        body: "在高牆之內，收音機是囚友連結外界、填補漫長黑夜的重要「精神寄託」。然而，這條微弱的天線卻受到重重官僚限制。懲教署對此有極嚴格的規定：家屬絕不能隨便郵寄或直接攜帶收音機探監。囚友必須先向福利官提出申請，待獲批後，家屬才能在探訪等候室的櫃台繳費，並由院所向指定供應商採購規定型號。這些收音機必須連接耳機，且絕對禁止任何錄音或上網功能。這台小小的機器不僅是接收資訊的工具，更是他們在鐵窗邊，確認自己未被世界遺忘的唯一信號。"
      },
      magazineCard: {
        headline: "剪貼而成的渴望",
        body: "一本利用『十頁信件』規定手工拼貼的『個人畫冊』。大家會按牆內手足的喜好（例如喜歡日本妹），將性感照片剪貼在十頁紙上寄進去，只是為了讓他們開心一點。略帶性感的圖片是允許的，但只要被認定為『過於露骨』就會立刻被沒收。每個月都要小心翼翼地拿捏這條模糊的界線。"
      },
      clothingCard: {
        headline: "抗暑的最後防線",
        body: "盛夏的監獄是一個沒有風的鐵盒子。這是一場關於「排汗」的戰役。在密不透風的倉位裡，這層薄薄的棉布是他們與濕疹、熱痱之間最後的緩衝。根據懲教署（CSD）規定，交來的底衫必須是純白色、100% 棉質、圓領、無口袋，且不能有任何金屬扣或拉鍊。家屬們總是在貨架前反覆摩挲，確認標籤上的百分比。一旦買錯了混紡材質，衣物就會被退回，那代表裡面的人又要多忍受一個星期的濕癢與悶熱。"
      }
    },
    stories: {
      "1841": "英國國旗在水坑口升起。維多利亞港開始從一個海盜出沒的寧靜錨地，蛻變為全球貿易的跳動心臟。鹹鹹的海風中夾雜著雪松與帝國的氣息。",
      "1898": "邊界向外延伸。租借新界，隨著蒸汽船取代木帆船，城市不斷擴張。天際線開始升起，磚木構成的森林倒映在深綠色的海水中。",
      "1941": "陰影籠罩海港。三年零八個月的沈默。太平山的燈火熄滅，海水成為一個在衝突磨鍊中鑄就的民族韌性的安靜見證者。",
      "1970": "霓虹時代來臨。官塘的工廠發出轟鳴聲，第一條過海隧道連接了兩岸的城市。窗戶傳出的音樂與降落啟德機場的噴射機咆哮聲交織在一起。",
      "1997": "雨中具有歷史意義的一夜。從皇后碼頭最後的告別。這座城市在兩個世界之間停頓，海港倒映著萬花筒般的煙火和千絲萬縷的記憶。",
      "placeholder": "這一年的記憶仍有待於在海港深處重新被發現。"
    },
    submit: {
      title: "未被記載的歷史",
      prompt: "歷史不僅由勝利者書寫，更留存在無數凡人的寂靜記憶中。你留下了什麼？你又帶走了什麼？",
      placeholder: "（留下你的故事。經整理後，這些回憶將成為香港時間軸的一部分。你的聲音將與這座城市的記憶同在。可以是一個街角、一個日期，或一種感覺。一切將匿名保存。）",
      sliderInstruction: "滑動以摺疊，並投進海中 ➔",
      cancel: "[ 返回岸邊 ]",
      successTitle: "記憶已投遞",
      successMessage: "您的故事已收到並送交審核。一旦通過驗證，你的聲音將與這座城市的記憶同在。"
    },
    onboarding: {
      title: "一個流動的檔案館",
      body: "歡迎來到維多利亞港——這不僅是一條水道，也是記憶、集體行動與韌性的載體。在這裡，歷史並非靜止的記錄；它隨潮汐流動與演變。",
      step1: "時間軸：穿梭於城市覺醒的關鍵時刻。",
      step2: "船隻：繪製一艘船，送到數位之海中並留下你的訊息。",
      step3: "見證：點擊漂浮的記憶，探索未被講述的故事。",
      action: "[ 開始旅程 ]"
    },
    reminder: {
      title: "溫馨提示",
      body: "以下內容包含對社會事件的寫實描繪。在瀏覽此檔案時，請優先關注您的身心狀態。"
    },
    trauma: {
      logFeelings: " 記錄內心感受 ",
      needToRest: " 休息一下 ",
      close: "[ 關閉 ]",
      keepPrivate: "個人記錄",
      addToCollective: "加入集體日誌",
      horizon: "前往地平線",
      emotionLogTitle: "脈搏方格：情緒日誌",
      decompressionTitle: "靜心空間",
      gatekeeper: {
        setupTitle: "感官選擇",
        initiateBtn: "[ 開始放鬆 ]",
        stopBtn: "[ 提早結束 ]",
        cancelBtn: "[ 取消 ]",
        timeLabel: "持續時間",
        themes: {
          breathe: "呼吸",
          sea: "大海",
          country: "郊野",
          city: "城市"
        }
      },
      quadrants: {
        highUnpleasant: {
          label: "高能量 / 不安",
          words: ["焦慮", "憤怒", "沮喪", "透不過氣", "壓力大"]
        },
        highPleasant: {
          label: "高能量 / 愉悅",
          words: ["自豪", "充滿希望", "受啟發", "有活力", "喜悅"]
        },
        lowUnpleasant: {
          label: "低能量 / 不安",
          words: ["筋疲力盡", "悲傷", "孤獨", "難過", "麻木"]
        },
        lowPleasant: {
          label: "低能量 / 愉悅",
          words: ["反思", "冷靜", "平和", "感激", "平衡"]
        }
      }
    }
  }
};
