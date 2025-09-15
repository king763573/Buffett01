// 完整的40題投資理財題庫
const questionBank = [
    {
        id: 1,
        category: "價值投資",
        question: "巴菲特最著名的投資名言是什麼？",
        answer: "「別人恐懼時貪婪，別人貪婪時恐懼」",
        options: ["「買低賣高是投資王道」", "「別人恐懼時貪婪，別人貪婪時恐懼」", "「時間就是金錢」", "「投資有風險，理財需謹慎」"],
        correct: 1,
        explanation: "這句話體現了巴菲特逆向投資的核心理念。當市場恐慌下跌時，往往是優質股票被低估的時候，正是買入良機；當市場狂熱上漲時，股票往往被高估，應該謹慎甚至賣出。這需要投資者保持理性，不被市場情緒左右。"
    },
    {
        id: 2,
        category: "價值投資",
        question: "什麼是價值投資？",
        answer: "以合理或低於內在價值的價格買入優質企業股票的投資策略",
        options: ["快速買賣股票賺取差價", "以合理或低於內在價值的價格買入優質企業股票的投資策略", "只投資高成長股票", "跟隨市場熱點投資"],
        correct: 1,
        explanation: "價值投資由班傑明·格雷厄姆創立，巴菲特發揚光大。核心是找到市場價格低於內在價值的股票，相信長期而言價格會回歸價值。需要分析企業基本面，評估其真正價值，並在價格便宜時買入長期持有。"
    },
    {
        id: 3,
        category: "價值投資",
        question: "什麼是安全邊際？",
        answer: "股票內在價值與買入價格之間的差距，用來降低投資風險",
        options: ["投資組合中現金的比例", "股票內在價值與買入價格之間的差距，用來降低投資風險", "股票的止損點設定", "投資期限的長短"],
        correct: 1,
        explanation: "安全邊際是價值投資的核心概念，由格雷厄姆提出。假如你估算一支股票內在價值100元，但以80元買入，那麼20元就是安全邊際。即使估值有誤差，這個緩衝區可以保護投資者避免重大損失。安全邊際越大，投資越安全。"
    },
    {
        id: 4,
        category: "價值投資",
        question: "巴菲特的3M投資法則是什麼？",
        answer: "Management（企業管治）、Moat（護城河）、Margin of Safety（安全邊際）",
        options: ["Money、Market、Management", "Management（企業管治）、Moat（護城河）、Margin of Safety（安全邊際）", "Maximum、Minimum、Medium", "Morning、Midday、Night"],
        correct: 1,
        explanation: "3M法則是巴菲特價值投資的核心框架：1）Management-優秀的管理層和企業治理；2）Moat-企業的競爭優勢和護城河；3）Margin of Safety-足夠的安全邊際。前兩個M幫助找到優質企業，最後一個M確保合理的買入價格。"
    },
    {
        id: 5,
        category: "價值投資",
        question: "什麼是企業的「護城河」？",
        answer: "企業的核心競爭優勢，能夠阻止競爭者進入並維持高利潤的能力",
        options: ["企業的現金儲備", "企業的核心競爭優勢，能夠阻止競爭者進入並維持高利潤的能力", "企業的員工數量", "企業的廠房規模"],
        correct: 1,
        explanation: "護城河概念由巴菲特提出，指企業的持續競爭優勢。包括：品牌優勢（如可口可樂）、網絡效應（如臉書）、成本優勢、高轉換成本、政府特許經營權等。護城河越寬，企業越能維持高利潤和市場地位，是長期投資的重要考量。"
    },
    {
        id: 6,
        category: "股息投資",
        question: "股息投資的核心原則是什麼？",
        answer: "選擇能持續穩定配息且有成長潛力的企業進行長期投資",
        options: ["只選擇殖利率最高的股票", "選擇能持續穩定配息且有成長潛力的企業進行長期投資", "頻繁買賣高股息股票", "只關注當年的配息金額"],
        correct: 1,
        explanation: "股息投資重點不只是高殖利率，更要看企業能否持續穩定配息。應分析：1）企業盈利能力和現金流；2）配息政策的穩定性；3）股息成長的可持續性。避免單純追求高殖利率而忽視企業基本面，「會長大的息」比「高殖利率」更重要。"
    },
    {
        id: 7,
        category: "基本概念",
        question: "什麼是複利效應？",
        answer: "利息再投資產生利息，讓財富以指數方式增長的現象",
        options: ["單純的利息計算", "利息再投資產生利息，讓財富以指數方式增長的現象", "股價上漲的倍數", "投資組合的分散程度"],
        correct: 1,
        explanation: "複利被愛因斯坦稱為「世界第八大奇蹟」。與單利不同，複利是將每期收益再投資，下期以更大的本金計算收益。時間越長，複利效應越顯著。例如年報酬10%，投資40年後，複利結果比單利多出數倍。這就是為什麼要儘早開始投資的原因。"
    },
    {
        id: 8,
        category: "風險管理",
        question: "分散投資的核心原則是什麼？",
        answer: "不要把所有雞蛋放在同一個籃子裡，將資金分散到不同資產和行業",
        options: ["集中投資於最熟悉的股票", "不要把所有雞蛋放在同一個籃子裡，將資金分散到不同資產和行業", "只投資同一個產業的龍頭股", "把資金分散到越多股票越好"],
        correct: 1,
        explanation: "分散投資可以降低系統性風險。包括：1）不同資產類別（股票、債券、房地產）；2）不同行業和公司；3）不同地區市場；4）不同時間點投入（定期定額）。目標是當某項投資表現不佳時，其他投資能提供保護，提高整體投資組合的穩定性。"
    },
    {
        id: 9,
        category: "被動收入",
        question: "什麼是被動收入？",
        answer: "不需持續勞動投入，就能穩定獲得的收入來源",
        options: ["加班獲得的額外收入", "不需持續勞動投入，就能穩定獲得的收入來源", "兼職工作的收入", "年終獎金"],
        correct: 1,
        explanation: "被動收入是財務自由的關鍵。主要類型：1）資本型-股息、租金、債券利息；2）創作型-版稅、線上課程收入。與主動收入（薪水）不同，被動收入在你不工作時仍能產生。建立被動收入需要前期投入時間或資金，但長期能提供現金流保障。"
    },
    {
        id: 10,
        category: "投資心態",
        question: "投資成功最重要的心態是什麼？",
        answer: "長期投資思維和情緒控制能力",
        options: ["快進快出的交易技巧", "長期投資思維和情緒控制能力", "跟隨市場熱點的敏感度", "預測市場走勢的能力"],
        correct: 1,
        explanation: "投資成功70%靠心理素質，30%靠技術分析。關鍵心態：1）長期思維-不被短期波動影響；2）情緒控制-避免恐懼和貪婪主導決策；3）理性分析-基於事實而非情緒做決定；4）耐心等待-好的投資機會需要時間；5）持續學習-市場在變化，知識需要更新。"
    },
    {
        id: 11,
        category: "ETF投資",
        question: "ETF是什麼？",
        answer: "在交易所交易的指數型基金，追蹤特定指數表現",
        options: ["特殊的股票類型", "在交易所交易的指數型基金，追蹤特定指數表現", "高風險的衍生性商品", "只能長期持有的基金"],
        correct: 1,
        explanation: "ETF（Exchange-Traded Fund）是指數股票型基金，在交易所像股票一樣交易，但追蹤特定指數的表現。它集合了一籃子股票或債券，讓投資人可以透過單一標的達到分散投資的效果，同時享有低費用、高流動性的優勢。"
    },
    {
        id: 12,
        category: "ETF投資",
        question: "ETF投資的核心-衛星策略是什麼？",
        answer: "核心配置大盤ETF（80%），衛星配置主題型ETF（20%）",
        options: ["核心配置債券ETF，衛星配置股票ETF", "核心配置大盤ETF（80%），衛星配置主題型ETF（20%）", "核心配置個股，衛星配置ETF", "平均分配所有ETF"],
        correct: 1,
        explanation: "核心-衛星策略是ETF投資的經典配置方法。核心部分（80%）選擇追蹤大盤指數的穩健ETF，如台灣0050、美國S&P 500 ETF；衛星部分（20%）投資特定產業或主題型ETF，如科技、半導體、高股息等，以增加組合多樣性和潛在超額報酬。"
    },
    {
        id: 13,
        category: "財報分析",
        question: "ROE（股東權益報酬率）代表什麼？",
        answer: "衡量公司用股東資金賺了多少錢的指標",
        options: ["公司的總資產規模", "衡量公司用股東資金賺了多少錢的指標", "公司的負債比例", "公司的現金流量"],
        correct: 1,
        explanation: "ROE（Return on Equity）= 稅後淨利 ÷ 股東權益，代表股東每投資1元能賺回多少錢。ROE越高，表示公司運用股東資金的效率越好。一般而言，ROE持續超過15%的公司算是經營良好，是評估企業獲利能力的重要指標。"
    },
    {
        id: 14,
        category: "財報分析",
        question: "毛利率的計算公式是什麼？",
        answer: "（營業收入－營業成本）÷ 營業收入",
        options: ["淨利 ÷ 營業收入", "（營業收入－營業成本）÷ 營業收入", "營業收入 ÷ 總資產", "現金流 ÷ 營業收入"],
        correct: 1,
        explanation: "毛利率 = （營業收入－營業成本）÷ 營業收入 × 100%，反映企業產品或服務的基本盈利能力。毛利率高表示產品附加價值高、成本控制佳或有定價優勢；毛利率下降可能代表競爭加劇或成本上升，是觀察企業競爭力的重要指標。"
    },
    {
        id: 15,
        category: "財報分析",
        question: "流動比率主要用來評估什麼？",
        answer: "企業短期償債能力",
        options: ["企業的獲利能力", "企業短期償債能力", "企業的成長潛力", "企業的市場佔有率"],
        correct: 1,
        explanation: "流動比率 = 流動資產 ÷ 流動負債，衡量企業在短期內（通常一年內）償還債務的能力。一般認為流動比率在1.5-2之間較為健康，過低可能有資金週轉困難，過高則可能代表資金運用效率不佳。"
    },
    {
        id: 16,
        category: "資產配置",
        question: "資產配置的主要目的是什麼？",
        answer: "分散風險並優化投資組合的風險報酬比",
        options: ["追求最高投資報酬", "分散風險並優化投資組合的風險報酬比", "降低投資成本", "簡化投資決策"],
        correct: 1,
        explanation: "資產配置是將資金按比例分配到不同資產類別（股票、債券、現金等）的策略。主要目的是在可接受的風險水準下，追求最佳的投資報酬，同時透過不同資產間的相關性差異來分散風險，提高投資組合的穩定性。"
    },
    {
        id: 17,
        category: "資產配置",
        question: "什麼是再平衡？",
        answer: "定期調整各類資產比例回到原始設定目標",
        options: ["增加投資金額", "定期調整各類資產比例回到原始設定目標", "更換投資標的", "提高風險承受度"],
        correct: 1,
        explanation: "再平衡是指定期檢視並調整投資組合中各類資產的比例，使其回到原始設定的目標配置。例如原本設定股債比6:4，若股票上漲使比例變為7:3，就需要賣出部分股票買進債券，維持原有配置。這有助於控制風險並落實逢高賣出、逢低買進的紀律。"
    },
    {
        id: 18,
        category: "市場概念",
        question: "牛市和熊市的區別是什麼？",
        answer: "牛市是上漲趨勢，熊市是下跌趨勢",
        options: ["牛市波動大，熊市波動小", "牛市是上漲趨勢，熊市是下跌趨勢", "牛市適合短線，熊市適合長線", "牛市風險高，熊市風險低"],
        correct: 1,
        explanation: "牛市（Bull Market）指市場整體呈現上漲趨勢，通常伴隨經濟成長、企業獲利增加、投資信心高漲；熊市（Bear Market）指市場整體呈現下跌趨勢，通常伴隨經濟衰退、獲利下滑、投資信心不足。了解市場週期有助於調整投資策略。"
    },
    {
        id: 19,
        category: "風險管理",
        question: "為什麼要設定投資停損點？",
        answer: "保護本金，避免單筆投資造成過度損失",
        options: ["增加投資收益", "保護本金，避免單筆投資造成過度損失", "提高交易頻率", "跟隨市場趨勢"],
        correct: 1,
        explanation: "停損是風險控制的重要工具。設定停損點可以：1）限制單筆投資的最大虧損；2）避免情緒化決策；3）保護投資本金。但要注意，機械式停損可能讓你在暫時調整中被迫賣出優質資產。對於長期價值投資，更應關注基本面變化而非短期價格波動。"
    },
    {
        id: 20,
        category: "投資心態",
        question: "如何控制投資情緒？",
        answer: "建立投資原則、分散風險、保持長期視角",
        options: ["頻繁交易分散注意力", "建立投資原則、分散風險、保持長期視角", "跟隨專家建議", "避免關注市場消息"],
        correct: 1,
        explanation: "情緒控制是投資成功的關鍵。方法：1）事先制定投資策略和原則，嚴格執行；2）分散投資降低單一損失影響；3）設定合理預期，接受短期波動；4）定期檢視而非每日盯盤；5）學習投資知識增加信心；6）記錄投資日誌反思決策過程。"
    },
    {
        id: 21,
        category: "ETF投資",
        question: "Smart Beta ETF是什麼？",
        answer: "根據特定因子（如價值、成長、品質等）選股的ETF",
        options: ["使用人工智能選股的ETF", "根據特定因子（如價值、成長、品質等）選股的ETF", "只投資科技股的ETF", "採用主動管理的ETF"],
        correct: 1,
        explanation: "Smart Beta ETF是介於被動和主動投資間的策略，不單純按市值加權，而是根據特定因子（如低波動、高股息、品質、動能等）來選股和加權。目標是獲得比傳統市值加權指數更好的風險調整後報酬。"
    },
    {
        id: 22,
        category: "ETF投資",
        question: "定期定額投資ETF的優勢是什麼？",
        answer: "平均成本法，降低市場時機風險",
        options: ["保證獲利", "平均成本法，降低市場時機風險", "減少手續費", "提高流動性"],
        correct: 1,
        explanation: "定期定額投資ETF的優勢：1）平均成本法-市場低時買多，高時買少，平滑投資成本；2）降低擇時風險-不需判斷進場時機；3）培養投資紀律-避免情緒化操作；4）適合小額投資者；5）長期而言能享受市場成長帶來的報酬。"
    },
    {
        id: 23,
        category: "財報分析",
        question: "現金流量表主要反映什麼資訊？",
        answer: "企業實際現金進出狀況和現金創造能力",
        options: ["企業的獲利水準", "企業實際現金進出狀況和現金創造能力", "企業的資產規模", "企業的負債狀況"],
        correct: 1,
        explanation: "現金流量表記錄企業在特定期間內現金的實際流入和流出，分為營業、投資、融資三大活動。與損益表不同，現金流量表反映的是真實的現金變動，不受會計方法影響。營業現金流為正且持續成長，通常表示企業經營健康。"
    },
    {
        id: 24,
        category: "財報分析",
        question: "負債比率過高可能代表什麼風險？",
        answer: "財務槓桿過高，償債壓力大，財務風險增加",
        options: ["獲利能力強", "財務槓桿過高，償債壓力大，財務風險增加", "成長潛力大", "管理效率高"],
        correct: 1,
        explanation: "負債比率 = 總負債 ÷ 總資產，反映企業資產中有多少是靠借錢支撐。負債比率過高（一般超過60%）可能代表：1）財務槓桿過度；2）利息負擔重；3）經濟下滑時償債風險大；4）財務彈性不足。但適度負債也能放大股東報酬。"
    },
    {
        id: 25,
        category: "資產配置",
        question: "積極型投資組合通常如何配置？",
        answer: "股票60-80%，債券10-30%，現金5-15%",
        options: ["債券60-80%，股票10-30%", "股票60-80%，債券10-30%，現金5-15%", "只投資股票", "平均分配各類資產"],
        correct: 1,
        explanation: "積極型投資組合追求高報酬，風險承受度高，通常配置：股票60-80%（主要報酬來源）、債券10-30%（穩定收益和分散風險）、現金5-15%（流動性需求）。具體比例可依個人狀況、市場環境和投資目標調整。"
    },
    {
        id: 26,
        category: "資產配置",
        question: "保守型投資者適合什麼樣的資產配置？",
        answer: "債券和固定收益60-70%，股票25-35%，現金5-15%",
        options: ["全部投資股票", "債券和固定收益60-70%，股票25-35%，現金5-15%", "只投資現金和定存", "平均分配所有資產"],
        correct: 1,
        explanation: "保守型投資者優先保護本金，追求穩定收益，適合配置：債券和固定收益商品60-70%（穩定收息）、股票25-35%（適度成長）、現金5-15%（應急需求）。這種配置能在承受較低風險下獲得穩健報酬。"
    },
    {
        id: 27,
        category: "市場概念",
        question: "什麼是通貨膨脹對投資的影響？",
        answer: "降低現金購買力，需要投資來對抗通脹",
        options: ["提高投資報酬", "降低現金購買力，需要投資來對抗通脹", "增加投資風險", "沒有任何影響"],
        correct: 1,
        explanation: "通貨膨脹會侵蝕現金的購買力，例如年通脹率3%，現金的實際價值就會每年減少3%。因此需要透過投資來對抗通脹：1）股票長期報酬通常能跑贏通脹；2）房地產有通脹保護效果；3）通脹連結債券直接對抗通脹；4）持有現金過多會實質虧損。"
    },
    {
        id: 28,
        category: "投資心態",
        question: "長期投資的定義一般是多久？",
        answer: "5年以上",
        options: ["1年以上", "3年以上", "5年以上", "10年以上"],
        correct: 2,
        explanation: "長期投資一般定義為5年以上，更理想是10年或更久。長期投資的優勢：1）讓複利效應充分發揮；2）平滑短期市場波動；3）降低交易成本；4）減少擇時壓力；5）享受企業成長和經濟成長的果實。巴菲特說「如果不願意持有10年，就不要持有10秒鐘」。"
    },
    {
        id: 29,
        category: "風險管理",
        question: "投資組合中現金比例應該如何決定？",
        answer: "根據市場估值和個人需求決定，通常5-25%",
        options: ["越多越好", "根據市場估值和個人需求決定，通常5-25%", "不需要持有現金", "固定20%"],
        correct: 1,
        explanation: "現金比例應考慮：1）市場估值-高估時多留現金，低估時少留現金；2）個人需求-應急資金、短期支出需求；3）投資機會-保留現金等待好機會；4）風險承受度-保守者現金比例較高。一般建議5-25%，課程提到可參考S&P500本益比調整現金比例。"
    },
    {
        id: 30,
        category: "被動收入",
        question: "建立被動收入的主要方式有哪些？",
        answer: "股息投資、房租收入、債券利息、版稅收入",
        options: ["只有股息投資", "股息投資、房租收入、債券利息、版稅收入", "只有銀行定存", "只有工作收入"],
        correct: 1,
        explanation: "建立被動收入的主要方式：1）資本型-股息、房租、債券利息、基金配息；2）創作型-版稅、專利授權、線上課程；3）商業型-特許經營、自動化事業。關鍵是前期需要投入資本或時間，後期能持續產生現金流而不需太多勞動投入。"
    },
    {
        id: 31,
        category: "ETF投資",
        question: "債券ETF的主要功能是什麼？",
        answer: "提供穩定收益和分散股票風險",
        options: ["獲得高報酬", "提供穩定收益和分散股票風險", "對抗通膨", "提高投資靈活性"],
        correct: 1,
        explanation: "債券ETF的主要功能：1）穩定收益-定期配息，收益相對穩定；2）風險分散-與股票相關性低，平衡組合風險；3）資本保護-波動度較股票低；4）流動性-可隨時買賣；5）通縮保護-經濟衰退時表現較佳。是資產配置中重要的防守型工具。"
    },
    {
        id: 32,
        category: "ETF投資",
        question: "高股息ETF適合什麼樣的投資者？",
        answer: "追求穩定現金流的投資者",
        options: ["追求高成長的投資者", "追求穩定現金流的投資者", "短線交易者", "風險偏好者"],
        correct: 1,
        explanation: "高股息ETF適合：1）追求現金流的投資者-退休族、需要定期收入者；2）保守型投資者-相對穩定，波動較小；3）通脹對沖-股息通常會隨通脹調整；4）長期持有者-享受股息復投效果。但需注意不能只看殖利率高低，還要評估股息的穩定性和成長性。"
    },
    {
        id: 33,
        category: "財報分析",
        question: "存貨周轉率高代表什麼？",
        answer: "商品銷售效率好，資金運用效率高",
        options: ["存貨太多", "商品銷售效率好，資金運用效率高", "銷售困難", "成本控制差"],
        correct: 1,
        explanation: "存貨周轉率 = 銷貨成本 ÷ 平均存貨，衡量存貨變現的速度。周轉率高表示：1）商品熱銷，銷售效率佳；2）資金占用時間短；3）管理效率好；4）降低存貨過時風險。但過高也可能代表存貨不足影響銷售，需配合毛利率等指標綜合判斷。"
    },
    {
        id: 34,
        category: "財報分析",
        question: "什麼是本益比（P/E Ratio）？",
        answer: "股價除以每股盈餘，衡量股票相對便宜程度",
        options: ["股息除以股價", "股價除以每股盈餘，衡量股票相對便宜程度", "總資產除以淨利", "營收除以股價"],
        correct: 1,
        explanation: "本益比（P/E）= 股價 ÷ 每股盈餘(EPS)，代表投資者願意為每元盈餘付出多少價格。本益比低可能代表股票被低估或公司前景不佳；本益比高可能代表市場對公司成長預期高或股票被高估。需與同業、歷史水準比較才有意義。"
    },
    {
        id: 35,
        category: "市場概念",
        question: "什麼是市場波動度（Volatility）？",
        answer: "衡量價格變動幅度和頻率的指標",
        options: ["股票的平均報酬", "衡量價格變動幅度和頻率的指標", "股票的交易量", "股票的流動性"],
        correct: 1,
        explanation: "波動度衡量資產價格變動的劇烈程度。高波動度意味著價格變動幅度大、頻率高，風險和機會並存；低波動度則相對穩定。波動度受多因素影響：市場情緒、經濟數據、突發事件等。了解波動度有助於：1）評估風險；2）選擇適合的投資策略；3）決定部位大小。"
    },
    {
        id: 36,
        category: "資產配置",
        question: "什麼是相關性在資產配置中的重要性？",
        answer: "相關性低的資產能更好地分散風險",
        options: ["相關性高的資產報酬更好", "相關性低的資產能更好地分散風險", "相關性不影響投資", "相關性只影響交易成本"],
        correct: 1,
        explanation: "相關性衡量不同資產價格變動的關聯程度。相關性低（甚至負相關）的資產組合能：1）更好分散風險-一個下跌時另一個可能上漲；2）降低組合整體波動；3）提高風險調整後報酬。例如股票與債券通常負相關，股票與黃金相關性也較低。"
    },
    {
        id: 37,
        category: "投資心態",
        question: "什麼是投資紀律？",
        answer: "嚴格遵守投資計劃，不受情緒影響",
        options: ["頻繁調整投資策略", "嚴格遵守投資計劃，不受情緒影響", "跟隨市場熱點", "追求最高報酬"],
        correct: 1,
        explanation: "投資紀律是成功投資的關鍵，包括：1）制定明確的投資計劃和原則；2）嚴格執行，不受市場情緒影響；3）定期檢討但不頻繁更改；4）控制風險，設定停損點；5）保持長期視角；6）避免衝動決策。有紀律的投資者長期表現通常優於頻繁交易者。"
    },
    {
        id: 38,
        category: "風險管理",
        question: "什麼是系統性風險和非系統性風險？",
        answer: "系統性風險影響整個市場，非系統性風險只影響特定公司或產業",
        options: ["系統性風險可以分散，非系統性風險不能分散", "系統性風險影響整個市場，非系統性風險只影響特定公司或產業", "兩者沒有區別", "系統性風險更容易控制"],
        correct: 1,
        explanation: "系統性風險（市場風險）影響整個市場，如經濟衰退、利率變動、政治事件，無法透過分散投資消除，只能透過資產配置降低。非系統性風險（個別風險）只影響特定公司或產業，如管理問題、產品缺陷，可透過分散投資不同公司、產業來消除。"
    },
    {
        id: 39,
        category: "被動收入",
        question: "FIRE運動的核心理念是什麼？",
        answer: "透過高儲蓄率和投資達到財務獨立，提早退休",
        options: ["只追求高薪工作", "透過高儲蓄率和投資達到財務獨立，提早退休", "投資高風險商品", "創業賺快錢"],
        correct: 1,
        explanation: "FIRE（Financial Independence, Retire Early）運動強調：1）高儲蓄率-通常50%以上；2）降低生活成本；3）投資指數基金等被動投資工具；4）累積25倍年支出的資產；5）透過4%提領率維持生活。核心是透過被動收入覆蓋生活支出，達到財務自由。"
    },
    {
        id: 40,
        category: "市場概念",
        question: "什麼是經濟週期對投資的影響？",
        answer: "不同週期階段適合不同的投資策略和資產類別",
        options: ["經濟週期不影響投資", "不同週期階段適合不同的投資策略和資產類別", "只有股票受經濟週期影響", "經濟週期無法預測"],
        correct: 1,
        explanation: "經濟週期包括復甦、繁榮、衰退、蕭條四階段。不同階段的投資策略：1）復甦期-股票表現佳，特別是週期股；2）繁榮期-通脹上升，商品、房地產表現好；3）衰退期-債券和防禦型股票較佳；4）蕭條期-現金為王，等待機會。了解週期有助於資產配置和選股。"
    }
];

// 應用程式主類別
class InvestmentQuizApp {
    constructor() {
        this.currentMode = null; // 'easy' 或 'hard'
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.isAnswering = false;
        this.selectedOption = null;
        
        // 困難模式專用
        this.isFlipped = false;
        
        this.initializeElements();
        this.bindEvents();
        this.showScreen('home');
    }
    
    initializeElements() {
        // 螢幕元素
        this.homeScreen = document.getElementById('home-screen');
        this.quizEasyScreen = document.getElementById('quiz-easy-screen');
        this.quizHardScreen = document.getElementById('quiz-hard-screen');
        this.resultScreen = document.getElementById('result-screen');
        
        // 首頁按鈕
        this.easyModeBtn = document.getElementById('easy-mode-btn');
        this.hardModeBtn = document.getElementById('hard-mode-btn');
        
        // 返回按鈕
        this.backToHomeEasy = document.getElementById('back-to-home-easy');
        this.backToHomeHard = document.getElementById('back-to-home-hard');
        
        // 簡單模式元素
        this.currentQuestionEasy = document.getElementById('current-question-easy');
        this.progressFillEasy = document.getElementById('progress-fill-easy');
        this.questionCategoryEasy = document.getElementById('question-category-easy');
        this.questionTextEasy = document.getElementById('question-text-easy');
        this.optionsContainer = document.getElementById('options-container');
        this.answerFeedback = document.getElementById('answer-feedback');
        this.feedbackResult = document.getElementById('feedback-result');
        this.correctAnswerDisplay = document.getElementById('correct-answer-display');
        this.explanationBtnEasy = document.getElementById('explanation-btn-easy');
        this.nextBtnEasy = document.getElementById('next-btn-easy');
        
        // 困難模式元素
        this.currentQuestionHard = document.getElementById('current-question-hard');
        this.progressFillHard = document.getElementById('progress-fill-hard');
        this.questionCategoryHard = document.getElementById('question-category-hard');
        this.questionTextHard = document.getElementById('question-text-hard');
        this.answerTextHard = document.getElementById('answer-text-hard');
        this.flashcard = document.getElementById('flashcard');
        this.flipBtn = document.getElementById('flip-btn');
        this.correctBtn = document.getElementById('correct-btn');
        this.wrongBtn = document.getElementById('wrong-btn');
        this.explanationBtnHard = document.getElementById('explanation-btn-hard');
        
        // 結果元素
        this.scoreText = document.getElementById('score-text');
        this.percentageText = document.getElementById('percentage-text');
        this.resultMessage = document.getElementById('result-message');
        this.resultIcon = document.getElementById('result-icon');
        this.restartBtn = document.getElementById('restart-btn');
        this.homeBtn = document.getElementById('home-btn');
        
        // 彈出視窗元素
        this.explanationModal = document.getElementById('explanation-modal');
        this.explanationCategory = document.getElementById('explanation-category');
        this.explanationQuestion = document.getElementById('explanation-question');
        this.explanationAnswer = document.getElementById('explanation-answer');
        this.explanationText = document.getElementById('explanation-text');
        this.closeModal = document.getElementById('close-modal');
        this.closeExplanation = document.getElementById('close-explanation');
    }
    
    bindEvents() {
        // 首頁模式選擇
        this.easyModeBtn.addEventListener('click', () => this.startQuiz('easy'));
        this.hardModeBtn.addEventListener('click', () => this.startQuiz('hard'));
        
        // 返回首頁
        this.backToHomeEasy.addEventListener('click', () => this.goHome());
        this.backToHomeHard.addEventListener('click', () => this.goHome());
        this.homeBtn.addEventListener('click', () => this.goHome());
        
        // 簡單模式事件
        this.nextBtnEasy.addEventListener('click', () => this.nextQuestion());
        this.explanationBtnEasy.addEventListener('click', () => this.showExplanation());
        
        // 困難模式事件
        this.flipBtn.addEventListener('click', () => this.flipCard());
        this.correctBtn.addEventListener('click', () => this.answerHardQuestion(true));
        this.wrongBtn.addEventListener('click', () => this.answerHardQuestion(false));
        this.explanationBtnHard.addEventListener('click', () => this.showExplanation());
        
        // 結果頁面
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
        
        // 彈出視窗事件
        this.closeModal.addEventListener('click', () => this.hideExplanation());
        this.closeExplanation.addEventListener('click', () => this.hideExplanation());
        this.explanationModal.addEventListener('click', (e) => {
            if (e.target === this.explanationModal) {
                this.hideExplanation();
            }
        });
        
        // 鍵盤事件
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideExplanation();
            }
        });
    }
    
    showScreen(screenName) {
        const screens = ['home', 'quiz-easy', 'quiz-hard', 'result'];
        screens.forEach(screen => {
            const element = document.getElementById(`${screen}-screen`);
            if (screen === screenName) {
                element.classList.remove('hidden');
                element.classList.add('active');
            } else {
                element.classList.add('hidden');
                element.classList.remove('active');
            }
        });
    }
    
    startQuiz(mode) {
        this.currentMode = mode;
        this.currentQuestions = this.getRandomQuestions(5);
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.isAnswering = false;
        this.selectedOption = null;
        
        // 困難模式重置
        if (mode === 'hard') {
            this.isFlipped = false;
        }
        
        this.showScreen(`quiz-${mode}`);
        this.displayQuestion();
    }
    
    getRandomQuestions(count) {
        const shuffled = [...questionBank].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }
    
    displayQuestion() {
        const question = this.currentQuestions[this.currentQuestionIndex];
        const questionNumber = this.currentQuestionIndex + 1;
        const progress = (questionNumber / 5) * 100;
        
        if (this.currentMode === 'easy') {
            this.displayEasyQuestion(question, questionNumber, progress);
        } else {
            this.displayHardQuestion(question, questionNumber, progress);
        }
    }
    
    displayEasyQuestion(question, questionNumber, progress) {
        // 更新進度
        this.currentQuestionEasy.textContent = questionNumber;
        this.progressFillEasy.style.width = `${progress}%`;
        
        // 顯示問題內容
        this.questionCategoryEasy.textContent = question.category;
        this.questionTextEasy.textContent = question.question;
        
        // 生成選項
        this.generateOptions(question);
        
        // 隱藏反饋區域
        this.answerFeedback.classList.add('hidden');
        this.isAnswering = false;
        this.selectedOption = null;
    }
    
    displayHardQuestion(question, questionNumber, progress) {
        // 更新進度
        this.currentQuestionHard.textContent = questionNumber;
        this.progressFillHard.style.width = `${progress}%`;
        
        // 顯示問題內容
        this.questionCategoryHard.textContent = question.category;
        this.questionTextHard.textContent = question.question;
        this.answerTextHard.textContent = question.answer;
        
        // 重置卡片狀態
        this.flashcard.classList.remove('flipped');
        this.isFlipped = false;
        this.flipBtn.textContent = '翻面查看答案';
        this.isAnswering = false;
    }
    
    generateOptions(question) {
        this.optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionBtn = document.createElement('button');
            optionBtn.className = 'option-btn';
            optionBtn.textContent = option;
            optionBtn.setAttribute('data-option', String.fromCharCode(65 + index)); // A, B, C, D
            optionBtn.addEventListener('click', () => this.selectOption(index, optionBtn));
            
            this.optionsContainer.appendChild(optionBtn);
        });
    }
    
    selectOption(optionIndex, buttonElement) {
        if (this.isAnswering) return;
        
        this.isAnswering = true;
        this.selectedOption = optionIndex;
        
        const question = this.currentQuestions[this.currentQuestionIndex];
        const isCorrect = optionIndex === question.correct;
        
        // 更新分數
        if (isCorrect) {
            this.score++;
        }
        
        // 標記所有選項的正確性
        const options = this.optionsContainer.querySelectorAll('.option-btn');
        options.forEach((btn, index) => {
            btn.classList.add('disabled');
            if (index === question.correct) {
                btn.classList.add('correct');
            } else if (index === optionIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        // 顯示反饋
        this.showEasyFeedback(isCorrect, question);
    }
    
    showEasyFeedback(isCorrect, question) {
        this.feedbackResult.textContent = isCorrect ? '✅ 答對了！' : '❌ 答錯了！';
        this.feedbackResult.className = `feedback-result ${isCorrect ? 'correct' : 'incorrect'}`;
        
        this.correctAnswerDisplay.innerHTML = `<strong>正確答案：</strong>${question.answer}`;
        
        this.answerFeedback.classList.remove('hidden');
    }
    
    flipCard() {
        if (!this.isFlipped) {
            this.flashcard.classList.add('flipped');
            this.isFlipped = true;
            this.flipBtn.textContent = '返回問題';
        } else {
            this.flashcard.classList.remove('flipped');
            this.isFlipped = false;
            this.flipBtn.textContent = '翻面查看答案';
        }
    }
    
    answerHardQuestion(isCorrect) {
        if (this.isAnswering) return;
        
        this.isAnswering = true;
        
        if (isCorrect) {
            this.score++;
        }
        
        // 延遲進入下一題或顯示結果
        setTimeout(() => {
            this.nextQuestion();
        }, 800);
    }
    
    nextQuestion() {
        if (this.currentQuestionIndex >= 4) {
            this.showResults();
        } else {
            this.currentQuestionIndex++;
            this.displayQuestion();
        }
    }
    
    showResults() {
        const percentage = Math.round((this.score / 5) * 100);
        
        this.scoreText.textContent = `${this.score}/5`;
        this.percentageText.textContent = `${percentage}%`;
        
        // 根據分數顯示不同的訊息和圖示
        if (percentage >= 80) {
            this.resultIcon.textContent = '🎉';
            this.resultMessage.textContent = '太棒了！您對投資理財有很好的理解！建議可以開始實際投資並持續學習更進階的知識。';
        } else if (percentage >= 60) {
            this.resultIcon.textContent = '👍';
            this.resultMessage.textContent = '不錯的表現！您已掌握基本概念，建議多練習財報分析和資產配置相關題目。';
        } else if (percentage >= 40) {
            this.resultIcon.textContent = '💪';
            this.resultMessage.textContent = '還有進步空間！建議先複習價值投資和風險管理的基礎概念，再進行下次測驗。';
        } else {
            this.resultIcon.textContent = '📚';
            this.resultMessage.textContent = '加油！建議先系統性學習投資基礎知識，可從複利效應和分散投資開始。';
        }
        
        this.showScreen('result');
    }
    
    showExplanation() {
        const question = this.currentQuestions[this.currentQuestionIndex];
        
        this.explanationCategory.textContent = question.category;
        this.explanationQuestion.textContent = question.question;
        this.explanationAnswer.textContent = question.answer;
        this.explanationText.textContent = question.explanation;
        
        this.explanationModal.classList.remove('hidden');
    }
    
    hideExplanation() {
        this.explanationModal.classList.add('hidden');
    }
    
    restartQuiz() {
        this.startQuiz(this.currentMode);
    }
    
    goHome() {
        this.currentMode = null;
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.isAnswering = false;
        this.selectedOption = null;
        this.isFlipped = false;
        
        this.showScreen('home');
    }
}

// 初始化應用程式
document.addEventListener('DOMContentLoaded', () => {
    console.log('初始化投資理財學習系統 - 40題雙難度版本');
    new InvestmentQuizApp();
});