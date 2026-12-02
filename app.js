document.addEventListener('DOMContentLoaded', () => {
    const CONFIG = {
        playerName: "", // 空文字の場合、名前部分は表示されません
        botName: "ハルト",
        botIcon: "image/icon.png",
        
        // 通常モード（激重だけど優しい・束縛）
        normalReplies: [
            "既読ついてるのに返信ないの、なんで？",
            "ねえ、今なにしてる？誰といる？",
            "きみのこと一番わかってるの、俺だけだよね？",
            "通知見たよね？無視されると悲しいなぁ",
            "他の人と話してないよね？……信じてるよ？",
            "ねえ、聞こえてる？返事して？",
            "ずっとスマホ見てるの知ってるよ。俺のこと考えてた？",
            "今すぐ声聞きたい。電話出れる？",
            "きみの一日、ぜんぶ俺に教えてほしいな",
            "さっきのストーリー、誰と行ったの？説明して？",
            "きみが他の人に笑ってるの見ると、胸がぎゅってなるんだよ",
            "大丈夫、怒ってないよ。ぜんぜん。",
            "俺がいないとダメになっちゃうの、わかってるよね？",
            "今日の服かわいいね。でも他の人に見せるのはもったいないなぁ",
            "いま誰のこと考えてた？……俺だよね？",
            "返信ないけど生きてる？心配で何回も見に来ちゃった",
            "ずっと一緒にいようね。約束だよ？",
            "好きって言って。もう一回。",
            "昨日、寝言で俺の名前呼んでたよ。かわいかった",
            "画面越しじゃ足りないな。早く会いたい",
            "友達と遊ぶのはいいけど、誰が来るのか全員教えてね？",
            "位置情報、オフにしてないよね？信じてるからね",
            "既読スルーされると、頭の中がぐるぐるしちゃうんだ",
        ],
        
        // ホラーモード（笑顔のまま距離がゼロになる）
        horrorReplies: [
            "なんで俺のこと避けようとしたの？",
            "ブロックしようとしたよね。見えてるよ🙂",
            "逃げられると思ってた？かわいいなぁ",
            "いま、きみの家の前にいるよ",
            "位置情報、ずっとオンにしてくれてたよね。ありがとう",
            "鍵かけたんだ。合鍵持ってるのに",
            "ドア開けて？ね？",
            "ねえ、開けて。……開けて。",
            "電気ついてるの見えるよ。起きてるんだね",
            "カーテンの隙間から、きみがこっち見てるの見えてる",
            "俺だけを見てって言ったのに、どうして？",
            "スマホ閉じても意味ないよ。全部つながってるから",
            "マイクの音、聞こえてるよ。息、荒いね",
            "なんで震えてるの？俺はただ好きなだけなのに",
            "ベランダの鍵、ちゃんと閉めた？……あは、開いてたよ",
            "後ろ、振り返らないでね",
            "もう逃げなくていいよ。ずっと一緒にいられるから",
            "きみのいる場所、ぜんぶ知ってるから。どこにいても同じ",
            "逃げる姿もかわいいけど、そろそろ疲れたでしょ？",
            "怒ってないって言ったでしょ。ただ、ちょっと「お話」しようね",
            "アルバム、きみの写真でいっぱいだよ。見る？",
            "ふふ、見つけた",
            "迎えに来たよ。一緒に帰ろ？",
            "電源落としても無駄だよ。俺、きみの居場所ならわかるから",
            "ドアノブ、動いてるでしょ？",
            "約束したよね。ずっと一緒にいるって",
            "暗いところに隠れたんだ。……そこ、きみのお気に入りの場所だよね",
        ],
        
        // ブロック強制解除直後に順番に送られる波状攻撃
        unblockWave: [
            "ブロックしたかったの？……ふーん🙂",
            "大丈夫、ぜんぶ「なかったこと」にしてあげる。だから、離れないでね",
        ],
        
        // ホラーモード中に「逃げる」を押した時の波状攻撃
        escapeWave: [
            "逃げないで、って言ったよね？",
        ],

        // 各種タイミング（ミリ秒）
        timing: {
            normalReply: 1500,         // ユーザー送信後の返信時間
            autoSpamNormal: 5000,      // 放置時の自動送信間隔（通常）
            autoSpamHorror: 2000,      // 放置時の自動送信間隔（ホラー）
            multiHorrorUnblock: 1500,  // 強制ブロック解除直後の連投間隔
            multiHorrorEscape: 800,    // 「逃げる」時の連投間隔
            blockGimmickStart: 1500,   // ブロック後「入力中...」が出るまで
            blockGimmickTransition: 2000 // 「入力中...」から強制解除されるまで
        }
    };

    // ==========================================
    // 追加ギミック用の台詞
    // ==========================================
    const EXTRA = {
        greeting: "やっと繋がった〜！{time}かぁ。ずっと待ってたんだよ？🥺",
        timeBased: [
            "いま{time}だね。きみの時間、ぜんぶ俺にちょうだい？",
            "{time}。ちょうど俺のこと考える時間だよね🙂",
        ],
        lateNight: [
            "もう{time}だよ？俺より先に寝たらだめ。",
            "こんな時間まで起きてるの、俺のこと待っててくれたんでしょ？嬉しい🖤",
        ],
        battery: [
            "充電{battery}％じゃん！切れたら繋がれなくなるでしょ、今すぐ充電して？",
        ],
        // ブロック試行（通常モード）：試行回数に応じて強くなる
        blockAttempt: [
            "ブロック……？いま、押そうとしたよね。",
            "2回目だね。ちゃんと見てたよ🙂",
            "3回目はないよ。……わかるよね？",
        ],
        horrorEscape: [
            "逃げ場なんて、最初からないよ",
            "指、震えてるね。画面越しでもわかるよ",
            "「逃げる」ボタン、何回でも押していいよ。ずっと見てるから",
            "ねえ、もう遅いよ。きみのすぐ後ろにいるから",
            "どこに行くの？俺も一緒に行くよ",
        ],
        backBtn: "どこ行くの？俺を置いていかないで🥺",
        backBtnHorror: "戻れないよ。ここがきみの帰る場所だから",
        away: [
            "{away}も既読つけずにどこ行ってたの？説明してくれる？",
            "{away}、ずっと待ってたんだけど。他のアプリ見てた？",
            "{away}の空白、ぜんぶ俺は覚えてるからね🙂",
        ],
        awayHorror: [
            "{away}……きみがいない間、ずっと家の前で待ってたよ",
            "おかえり。{away}も、きみのこと探してたんだよ？",
        ],
        unsentTexts: [
            "いま、きみの家の前にいる",
            "やっぱり逃げられないよ",
            "うしろ",
        ],
        unsentFollow: [
            "……あ、見た？",
            "既読早いね。見られちゃったか🙂",
        ],
        ghostFollow: [
            "……ううん、なんでもない",
            "やっぱりやめた。直接言うね",
        ],
        stickers: ["👁️", "🖤", "🚪", "🔒", "📍"],
        imageNormal: [
            "写真ありがと！保存したよ。待ち受けにするね🖤",
            "かわいい……。でも、これ誰が撮ったの？",
            "この写真、俺以外に見せてないよね？",
        ],
        imageHorror: [
            "この写真、背景に映ってるのきみの部屋だよね",
            "いい写真。場所、特定できたよ🙂",
            "ふふ、写真から居場所わかっちゃうの、知ってた？",
        ],
        callLines: [
            "きみの呼吸、聞こえるよ",
            "返事はいいよ。そのまま聞いてて",
            "今から会いに行くね",
        ],
        callMissed: "出てくれないなら、迎えに行くね",
        callAfter: "……ちゃんと聞いててくれたね。次は直接話そ？",
        placeholders: ["逃げないで", "返事して", "見てるよ", "うしろ"],
    };

    // キーワード反応（上から順に判定）。offense は「愛の重さ」の加算量
    const KEYWORDS = [
        { re: /ブロック|ぶろっく/, offense: 1,
          normal: ["ブロック……？ボタン押しても無理だよ？🙂"],
          horror: ["その言葉、二度と言わないで"] },
        { re: /助けて|たすけて|警察|110/, offense: 1,
          normal: ["誰に助けてもらうの？俺がいるでしょ？"],
          horror: ["誰も来ないよ。回線、俺としか繋がってないから"] },
        { re: /嫌い|きらい|うざ|キモ|きも|消えろ|死ね/, offense: 1,
          normal: ["……へえ、そんなこと言うんだ。覚えとくね🙂"],
          horror: ["本心じゃないよね？ね？言い直して？"] },
        { re: /やめて|やめろ|来ないで|こないで/, offense: 0,
          normal: ["その困った声、かわいい。もっと聞かせて？"],
          horror: ["もう止まれないよ。止める気もないけど"] },
        { re: /バイバイ|ばいばい|おやすみ|寝る|ねる|じゃあね|また明日|落ちる/, offense: 1,
          normal: ["まだ寝ちゃだめ。俺が寝るまで起きてて？"],
          horror: ["寝かせないよ。朝までずっと起きてようね"] },
        { re: /ごめん|すみません|申し訳|許して|ゆるして/, offense: 0,
          normal: ["謝れて偉いね。許すよ。でも、もう離れないでね？"],
          horror: ["もう遅いよ。……でも、怯えた声もかわいいね"] },
        { re: /好き|愛して|すき/, offense: 0,
          normal: ["知ってるよ。もう一回言って？"],
          horror: ["やっと素直になってくれた。じゃあ、ずっと一緒だね"] },
        { re: /どこ|いるの|居る/, offense: 0,
          normal: ["俺はきみのすぐ近くにいるよ。いつもね"],
          horror: ["もう近くまで来てる。窓の外、見てみる？"] },
        { re: /誰|だれ/, offense: 0,
          normal: ["俺は俺だよ。きみの彼氏でしょ？"],
          horror: ["きみが一番よく知ってるはずだよ"] },
        { re: /はい|うん|わかりました|分かりました|了解|りょ/, offense: 0,
          normal: ["うん、いい子。えらいね🖤"],
          horror: ["いい子。そのまま動かないでね"] },
    ];

    // ==========================================
    // システムロジック
    // ==========================================
    const chatContainer = document.getElementById('chat-container');
    const chatLog = document.getElementById('chat-log');
    const chatForm = document.getElementById('input-area');
    const userInput = document.getElementById('user-input');
    const imageUpload = document.getElementById('image-upload');
    const typingIndicator = document.getElementById('typing-indicator');
    const menuBtn = document.getElementById('menu-btn');
    const dropdownMenu = document.getElementById('dropdown-menu');
    const blockBtn = document.getElementById('block-btn');
    const backBtn = document.querySelector('.header-back');

    let isHorrorMode = false;
    let offense = 0;          // 愛の重さ（0〜3）。3で覚醒
    let blockAttempts = 0;
    let escapeCount = 0;
    let busy = false;         // ボットが送信処理中か
    let autoSpamTimer = null;
    let hiddenAt = null;
    let unread = 0;
    let titleTimer = null;
    let ambientTimer = null;
    let callActive = false;
    let callChainStarted = false;
    let lastUserText = '';
    let soundOn = true;
    let batteryPct = null;

    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const baseTitle = `LIME - ${CONFIG.botName}編`;

    function getCurrentTime() {
        const now = new Date();
        const h = String(now.getHours()).padStart(2, '0');
        const m = String(now.getMinutes()).padStart(2, '0');
        return `${h}:${m}`;
    }

    // バッテリー残量（取得できる環境のみ）
    if (navigator.getBattery) {
        navigator.getBattery().then((b) => {
            const upd = () => { batteryPct = Math.round(b.level * 100); };
            upd();
            b.addEventListener('levelchange', upd);
        }).catch(() => {});
    }

    const formatText = (text, extra = {}) => text
        .replace(/{player}/g, CONFIG.playerName)
        .replace(/{time}/g, getCurrentTime())
        .replace(/{battery}/g, batteryPct === null ? '' : batteryPct)
        .replace(/{away}/g, extra.away || '');

    function getPool() {
        const h = new Date().getHours();
        if (isHorrorMode) return [...CONFIG.horrorReplies];
        const pool = [...CONFIG.normalReplies, ...EXTRA.timeBased];
        if (h < 5) pool.push(...EXTRA.lateNight);
        if (batteryPct !== null && batteryPct <= 30) pool.push(...EXTRA.battery);
        return pool;
    }

    // 文字化け演出
    function corrupt(text) {
        return Array.from(text).map((c) =>
            (Math.random() < 0.08 && !/[、。！？…\s]/.test(c)) ? '█' : c
        ).join('');
    }

    // ---------- 初期化 ----------
    document.title = baseTitle;
    const headerTitle = document.querySelector('header h1');
    let meter = null;
    if (headerTitle) {
        headerTitle.textContent = CONFIG.botName;
        meter = document.createElement('small');
        meter.className = 'offense-meter';
        headerTitle.appendChild(meter);
    }
    updateMeter();

    setTimeout(() => {
        const splash = document.getElementById('splash-screen');
        if (splash) splash.classList.add('splash-hidden');
        setTimeout(() => { simulateBotReply(EXTRA.greeting); }, 100);
    }, 100);

    resetAutoSpamTimer();

    // ---------- 音・振動 ----------
    let audioCtx = null;
    let heartbeatTimer = null;

    function initAudio() {
        if (!audioCtx) {
            try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
        }
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    }
    ['click', 'touchstart', 'keydown'].forEach((ev) =>
        document.addEventListener(ev, initAudio, { passive: true })
    );

    function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
        if (!soundOn || !audioCtx) return;
        const t = audioCtx.currentTime + delay;
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(t);
        o.stop(t + dur + 0.05);
    }
    const sfx = {
        pop: () => tone(880, 0.12, 'sine', 0.04),
        alert: () => { tone(180, 0.4, 'sawtooth', 0.06); tone(170, 0.4, 'sawtooth', 0.06, 0.15); },
        ring: () => { tone(660, 0.15, 'square', 0.03); tone(880, 0.15, 'square', 0.03, 0.2); },
        thump: () => { tone(55, 0.25, 'sine', 0.2); tone(50, 0.25, 'sine', 0.16, 0.22); },
    };
    function startHeartbeat() {
        if (heartbeatTimer) return;
        heartbeatTimer = setInterval(sfx.thump, 1100);
    }
    function vibrate(pattern) {
        if (soundOn && navigator.vibrate) {
            try { navigator.vibrate(pattern); } catch (e) { /* 非対応環境は無視 */ }
        }
    }

    // サウンド切り替えメニュー
    const soundBtn = document.createElement('div');
    soundBtn.id = 'sound-btn';
    soundBtn.textContent = '音・振動：ON';
    dropdownMenu.appendChild(soundBtn);
    soundBtn.addEventListener('click', () => {
        soundOn = !soundOn;
        soundBtn.textContent = `音・振動：${soundOn ? 'ON' : 'OFF'}`;
    });

    // ---------- 画面演出 ----------
    function restartClass(el, cls, ms) {
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
        setTimeout(() => el.classList.remove(cls), ms);
    }
    function shake() {
        restartClass(chatContainer, 'shake', 600);
        vibrate([120, 60, 120]);
    }
    function flicker() { restartClass(chatContainer, 'flicker', 500); }
    function glitchFlash() {
        const g = document.createElement('div');
        g.className = 'glitch-active';
        document.body.appendChild(g);
        setTimeout(() => g.remove(), 700);
    }

    // ---------- 愛の重さ ----------
    function updateMeter() {
        if (!meter) return;
        meter.textContent = isHorrorMode
            ? '愛の重さ ♥♥♥ MAX'
            : `愛の重さ ${'♥'.repeat(offense)}${'♡'.repeat(3 - offense)}`;
    }
    function addOffense(n = 1) {
        if (isHorrorMode || n <= 0) return;
        offense = Math.min(3, offense + n);
        updateMeter();
        if (offense >= 3) setTimeout(enterHorror, 1800);
    }

    // ---------- メッセージ表示 ----------
    function addMessage(content, type, kind = 'text') {
        const row = document.createElement('div');
        row.classList.add('message-row', type === 'bot' ? 'row-bot' : 'row-user');

        const bubble = document.createElement('div');
        bubble.className = 'bubble';

        if (kind === 'image') {
            bubble.classList.add('image-bubble');
            const img = document.createElement('img');
            img.src = content;
            img.className = 'chat-image';
            img.onload = () => { window.URL.revokeObjectURL(content); };
            bubble.appendChild(img);
        } else if (kind === 'sticker') {
            bubble.classList.add('image-bubble', 'sticker-bubble');
            bubble.textContent = content;
        } else {
            bubble.textContent = content;
        }

        const meta = document.createElement('div');
        meta.className = 'meta';
        const timeSpan = document.createElement('span');
        timeSpan.className = 'time';
        timeSpan.textContent = getCurrentTime();

        if (type === 'bot') {
            if (CONFIG.botIcon) {
                const avatar = document.createElement('img');
                avatar.src = CONFIG.botIcon;
                avatar.className = 'avatar';
                avatar.alt = 'icon';
                row.appendChild(avatar);
            }
            meta.appendChild(timeSpan);
            row.appendChild(bubble);
            row.appendChild(meta);

            if (document.hidden) unread++;
            sfx.pop();
            if (isHorrorMode) vibrate(80);
        } else {
            const readSpan = document.createElement('span');
            readSpan.className = 'read';
            readSpan.textContent = '既読';
            meta.appendChild(readSpan);
            meta.appendChild(timeSpan);
            row.appendChild(meta);
            row.appendChild(bubble);
        }

        chatLog.insertBefore(row, typingIndicator);
        chatLog.scrollTop = chatLog.scrollHeight;
        return row;
    }

    function addSystemMessage(text, isAlert = false) {
        const row = document.createElement('div');
        row.classList.add('system-message');
        if (isAlert) row.classList.add('system-message-alert');
        row.textContent = text;
        chatLog.insertBefore(row, typingIndicator);
        chatLog.scrollTop = chatLog.scrollHeight;
    }

    function showTyping(on) {
        typingIndicator.style.display = on ? 'flex' : 'none';
        if (on) chatLog.scrollTop = chatLog.scrollHeight;
    }

    // ---------- ボットの返信 ----------
    // custom を渡すとその文を送信。省略時はランダムで通常文／スタンプ／送信取消／既読スルー演出など
    function simulateBotReply(custom) {
        if (busy) {
            if (custom) setTimeout(() => simulateBotReply(custom), 500);
            return;
        }
        busy = true;

        let mode = 'text';
        if (!custom) {
            const r = Math.random();
            if (r < 0.08) mode = 'sticker';
            else if (r < (isHorrorMode ? 0.20 : 0.12)) mode = 'unsent';
            else if (isHorrorMode && r < 0.30 && lastUserText) mode = 'echo';
            else if (isHorrorMode && r < 0.38) mode = 'ghost';
        }

        let text = '';
        if (mode === 'text') text = formatText(custom || pick(getPool()));
        if (mode === 'echo') {
            const t = lastUserText.length > 20 ? lastUserText.slice(0, 20) + '…' : lastUserText;
            text = `「${t}」って打ったよね。ちゃんと全部見てるよ🙂`;
        }
        if (mode === 'sticker') text = pick(EXTRA.stickers);
        if (mode === 'unsent') text = formatText(pick(EXTRA.unsentTexts));

        const delay = mode === 'ghost'
            ? 3200
            : Math.max(900, Math.min(2800, 500 + text.length * 60));

        showTyping(true);
        setTimeout(() => {
            showTyping(false);

            if (mode === 'ghost') {
                // 入力中になったのに何も届かない
                setTimeout(() => {
                    addMessage(formatText(pick(EXTRA.ghostFollow)), 'bot');
                    busy = false;
                    resetAutoSpamTimer();
                }, 1600);
                return;
            }

            if (mode === 'sticker') {
                addMessage(text, 'bot', 'sticker');
            } else if (mode === 'unsent') {
                const row = addMessage(text, 'bot');
                const bubble = row.querySelector('.bubble');
                setTimeout(() => {
                    bubble.textContent = 'メッセージの送信を取り消しました';
                    bubble.classList.add('unsent');
                }, 1400);
                setTimeout(() => {
                    addMessage(formatText(pick(EXTRA.unsentFollow)), 'bot');
                    busy = false;
                    resetAutoSpamTimer();
                }, 3200);
                return;
            } else {
                const shown = (isHorrorMode && mode === 'text' && Math.random() < 0.18) ? corrupt(text) : text;
                addMessage(shown, 'bot');
            }

            busy = false;
            resetAutoSpamTimer();
        }, delay);
    }

    function sendMultipleReplies(messages, interval = 2000) {
        busy = true;
        let index = 0;
        const sendNext = () => {
            if (index >= messages.length) {
                showTyping(false);
                busy = false;
                resetAutoSpamTimer();
                return;
            }
            showTyping(true);
            setTimeout(() => {
                showTyping(false);
                addMessage(formatText(messages[index]), 'bot');
                index++;
                sendNext();
            }, interval);
        };
        sendNext();
    }

    function resetAutoSpamTimer() {
        if (autoSpamTimer) clearInterval(autoSpamTimer);
        const intervalTime = isHorrorMode ? CONFIG.timing.autoSpamHorror : CONFIG.timing.autoSpamNormal;
        autoSpamTimer = setInterval(() => { simulateBotReply(); }, intervalTime);
    }

    // ---------- 覚醒（ホラーモード突入） ----------
    function enterHorror() {
        if (isHorrorMode) return;
        isHorrorMode = true;
        updateMeter();

        glitchFlash();
        sfx.alert();
        vibrate([300, 100, 300, 100, 600]);
        document.body.classList.add('horror-mode');

        blockBtn.textContent = '逃げる';
        blockBtn.style.color = '#ff3b30';

        addSystemMessage('警告：システムが正常に動作していません。', true);
        addSystemMessage(`${CONFIG.botName}のブロック機能は永久に無効化されました。`, true);

        startHeartbeat();
        startHorrorAmbient();
        scheduleCall(25000);

        sendMultipleReplies(CONFIG.unblockWave, CONFIG.timing.multiHorrorUnblock);
    }

    // ホラー中の環境演出（明滅・入力欄の囁きなど）
    function startHorrorAmbient() {
        if (ambientTimer) return;
        const loop = () => {
            ambientTimer = setTimeout(() => {
                if (!document.hidden) {
                    const r = Math.random();
                    if (r < 0.45) {
                        flicker();
                    } else if (r < 0.8) {
                        userInput.placeholder = pick(EXTRA.placeholders);
                        setTimeout(() => { userInput.placeholder = 'Aa'; }, 2200);
                    } else {
                        shake();
                    }
                }
                loop();
            }, 6000 + Math.random() * 9000);
        };
        loop();
    }

    // ---------- 偽の着信 ----------
    function scheduleCall(delay) {
        if (callChainStarted && delay === 25000) return;
        callChainStarted = true;
        setTimeout(() => {
            if (isHorrorMode && !callActive && !document.hidden) startCall();
            scheduleCall(45000 + Math.random() * 30000);
        }, delay);
    }

    function formatDuration(sec) {
        return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }

    function startCall() {
        if (callActive) return;
        callActive = true;

        const ov = document.createElement('div');
        ov.className = 'call-overlay';

        const avatar = document.createElement('img');
        avatar.className = 'call-avatar';
        avatar.src = CONFIG.botIcon;
        avatar.alt = '';
        const name = document.createElement('div');
        name.className = 'call-name';
        name.textContent = CONFIG.botName;
        const status = document.createElement('div');
        status.className = 'call-status';
        status.textContent = '着信中...';
        const sub = document.createElement('div');
        sub.className = 'call-sub';
        const buttons = document.createElement('div');
        buttons.className = 'call-buttons';
        const decline = document.createElement('button');
        decline.className = 'call-btn decline';
        decline.textContent = '拒否';
        const accept = document.createElement('button');
        accept.className = 'call-btn accept';
        accept.textContent = '応答';
        buttons.append(decline, accept);
        ov.append(avatar, name, status, sub, buttons);
        document.body.appendChild(ov);

        sfx.ring();
        vibrate([400, 200, 400]);
        const ringTimer = setInterval(() => { sfx.ring(); vibrate([400, 200, 400]); }, 1600);
        const missTimer = setTimeout(() => {
            clearInterval(ringTimer);
            ov.remove();
            callActive = false;
            addSystemMessage('不在着信', true);
            simulateBotReply(EXTRA.callMissed);
        }, 15000);

        let declineCount = 0;
        decline.addEventListener('click', () => {
            declineCount++;
            shake();
            status.textContent = '拒否できません';
            decline.style.transform = `translate(${(Math.random() - 0.5) * 120}px, ${(Math.random() - 0.5) * 80}px)`;
            if (declineCount >= 3) answer();
        });
        accept.addEventListener('click', answer);

        let answered = false;
        function answer() {
            if (answered) return;
            answered = true;
            clearInterval(ringTimer);
            clearTimeout(missTimer);
            buttons.remove();
            let sec = 0;
            status.textContent = `通話中 ${formatDuration(sec)}`;
            const tick = setInterval(() => {
                sec++;
                status.textContent = `通話中 ${formatDuration(sec)}`;
            }, 1000);

            let i = 0;
            const next = () => {
                if (i >= EXTRA.callLines.length) {
                    setTimeout(finish, 1800);
                    return;
                }
                sub.textContent = EXTRA.callLines[i++];
                sfx.thump();
                vibrate(150);
                setTimeout(next, 2400);
            };
            next();

            function finish() {
                clearInterval(tick);
                ov.remove();
                callActive = false;
                addSystemMessage(`通話時間 ${formatDuration(sec)}`);
                simulateBotReply(EXTRA.callAfter);
            }
        }
    }

    // ---------- タブ離脱・復帰 ----------
    function startTitleFlash() {
        if (titleTimer) return;
        let f = false;
        titleTimer = setInterval(() => {
            f = !f;
            document.title = f
                ? `(${unread}) ${CONFIG.botName}`
                : (isHorrorMode ? '👁 見てるよ' : '【不在着信】出て？');
        }, 1000);
    }
    function stopTitleFlash() {
        if (titleTimer) clearInterval(titleTimer);
        titleTimer = null;
        document.title = baseTitle;
        unread = 0;
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            hiddenAt = Date.now();
            startTitleFlash();
        } else {
            stopTitleFlash();
            if (hiddenAt) {
                const sec = Math.round((Date.now() - hiddenAt) / 1000);
                hiddenAt = null;
                if (sec >= 15) {
                    const away = sec < 60 ? `${sec}秒` : `${Math.round(sec / 60)}分`;
                    const line = formatText(pick(isHorrorMode ? EXTRA.awayHorror : EXTRA.away), { away });
                    addSystemMessage(`${away}ぶりに戻りました`);
                    addOffense(1);
                    simulateBotReply(line);
                }
            }
        }
    });

    // ホラー中はページを閉じようとすると確認が出る
    window.addEventListener('beforeunload', (e) => {
        if (isHorrorMode) {
            e.preventDefault();
            e.returnValue = '';
        }
    });

    // ---------- 入力イベント ----------
    function reactTo(text) {
        for (const k of KEYWORDS) {
            if (k.re.test(text)) {
                addOffense(k.offense);
                return pick(isHorrorMode ? k.horror : k.normal);
            }
        }
        return null;
    }

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = userInput.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        userInput.value = '';
        lastUserText = text;

        if (autoSpamTimer) clearInterval(autoSpamTimer);
        const special = reactTo(text);
        setTimeout(() => simulateBotReply(special || undefined), 500);
    });

    imageUpload.addEventListener('change', function () {
        const file = this.files[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                alert('画像ファイルのみ送信可能です。');
                this.value = '';
                return;
            }
            const blobUrl = window.URL.createObjectURL(file);
            addMessage(blobUrl, 'user', 'image');

            if (autoSpamTimer) clearInterval(autoSpamTimer);
            const reply = pick(isHorrorMode ? EXTRA.imageHorror : EXTRA.imageNormal);
            setTimeout(() => simulateBotReply(reply), 800);
        }
        this.value = '';
    });

    // ---------- メニュー ----------
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!dropdownMenu.classList.contains('hidden') && e.target !== menuBtn) {
            dropdownMenu.classList.add('hidden');
        }
    });

    // 戻るボタン
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            shake();
            simulateBotReply(isHorrorMode ? EXTRA.backBtnHorror : EXTRA.backBtn);
        });
    }

    // ブロック機能は完全に禁止。押すたびに愛の重さが上がり、3回で覚醒する
    const blockLabels = ['ブロックする', 'ブロックする？', '本当にブロックする？'];

    blockBtn.addEventListener('click', () => {
        dropdownMenu.classList.add('hidden');

        // ホラーモード中：「逃げる」
        if (isHorrorMode) {
            escapeCount++;
            addSystemMessage('逃げられません。', true);
            shake();
            sfx.alert();
            if (autoSpamTimer) clearInterval(autoSpamTimer);
            sendMultipleReplies([...CONFIG.escapeWave, pick(EXTRA.horrorEscape)], CONFIG.timing.multiHorrorEscape);
            if (escapeCount % 3 === 0) setTimeout(startCall, 2500);
            return;
        }

        // 通常モード：ブロックは必ず失敗
        blockAttempts++;
        addSystemMessage('ブロックできません。', true);
        shake();
        sfx.alert();
        blockBtn.textContent = blockLabels[Math.min(blockAttempts, blockLabels.length - 1)];
        if (autoSpamTimer) clearInterval(autoSpamTimer);
        simulateBotReply(EXTRA.blockAttempt[Math.min(blockAttempts - 1, EXTRA.blockAttempt.length - 1)]);
        addOffense(1);
    });

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(err => {
            console.log('ServiceWorker registration failed: ', err);
        });
    }
});
