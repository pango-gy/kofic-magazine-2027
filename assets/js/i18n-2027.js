/* i18n 2027 — header language menu (KO / EN / JA / ZH) and client-side translation.
   Load this file synchronously in <head>. The dictionary for the chosen language
   (assets/i18n/<lang>.js) sets window.I18N_DICT = { "한국어 원문": "번역", ... }.
   Text is matched after whitespace is collapsed and <br> is turned into "\n". */
(function () {
    "use strict";

    var LANGS = [
        { code: "ko", short: "KO", name: "한국어" },
        { code: "en", short: "EN", name: "English" },
        { code: "ja", short: "JA", name: "日本語" },
        { code: "zh", short: "中文", name: "中文(简体)" }
    ];
    var KEY = "kofic-lang";
    var HTML_LANG = { ko: "ko", en: "en", ja: "ja", zh: "zh-CN" };

    var script = document.currentScript;
    var base = script ? script.src.replace(/js\/i18n-2027\.js.*$/, "") : "./assets/";

    var params = new URLSearchParams(location.search);
    var lang = params.get("lang") || localStorage.getItem(KEY) || "ko";
    if (!HTML_LANG[lang]) lang = "ko";
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }

    var root = document.documentElement;
    root.setAttribute("data-lang", lang);

    if (lang !== "ko") {
        root.lang = HTML_LANG[lang];
        root.classList.add("i18n-pending");
        var st = document.createElement("style");
        st.textContent = "html.i18n-pending body{visibility:hidden}";
        document.head.appendChild(st);
        document.write('<script src="' + base + 'i18n/' + lang + '.js?v=1"><\/script>');
        setTimeout(function () { root.classList.remove("i18n-pending"); }, 2500); // safety net
    }

    /* ---------------- translation ---------------- */
    var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, svg: 1, TEMPLATE: 1, CODE: 1 };
    var INLINE = { EM: 1, STRONG: 1, B: 1, I: 1, U: 1, MARK: 1, SMALL: 1, SUP: 1, SUB: 1, BR: 1, SPAN: 1, A: 1, CITE: 1, Q: 1, ABBR: 1, TIME: 1, S: 1, DEL: 1, INS: 1 };
    var BLOCKTEXT = { P: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, LI: 1, FIGCAPTION: 1, BLOCKQUOTE: 1, DT: 1, DD: 1, TD: 1, TH: 1, CAPTION: 1, LABEL: 1, BUTTON: 1, A: 1, SUMMARY: 1, LEGEND: 1, STRONG: 1, EM: 1, SPAN: 1, DIV: 1, Q: 1, CITE: 1, SMALL: 1, B: 1, OPTION: 1, TIME: 1 };
    var ATTRS = ["aria-label", "alt", "placeholder", "title", "data-label"];
    var HANGUL = /[\uac00-\ud7a3]/;

    var PATTERNS = {
        en: [
            [/^(\d{4})년 (\d{1,2})월호$/, function (m) { return MONTHS_EN[+m[2] - 1] + " " + m[1] + " Issue"; }],
            [/^(\d{4})년 (\d{1,2})월호 커버스토리$/, function (m) { return MONTHS_EN[+m[2] - 1] + " " + m[1] + " cover stories"; }],
            [/^약 (\d+)분 읽기$/, function (m) { return m[1] + " min read"; }],
            [/^기사 (\d+)편$/, function (m) { return m[1] + (m[1] === "1" ? " article" : " articles"); }],
            [/^(\d+)편$/, function (m) { return m[1] + (m[1] === "1" ? " article" : " articles"); }],
            [/^전체 (\d+)편 보기$/, function (m) { return "View all " + m[1]; }],
            [/^이 글의 목차 \((\d+)\)$/, function (m) { return "In this article (" + m[1] + ")"; }],
            [/^(\d+)번째 사진 보기 \(전체 (\d+)장\)$/, function (m) { return "View photo " + m[1] + " of " + m[2]; }],
            [/^(\d{1,2})월 (\d)주차 위클리 박스오피스$/, function (m) { return "Weekly Box Office: " + MONTHS_EN[+m[1] - 1] + ", Week " + m[2]; }],
            [/^(\d{1,2})월 개봉작 살펴보기$/, function (m) { return "A Look at " + MONTHS_EN[+m[1] - 1] + " Releases"; }],
            [/^(\d{1,2})월 개봉$/, function (m) { return "Released in " + MONTHS_EN[+m[1] - 1]; }],
            [/^(\d{4})년 (\d{1,2})월 (\d{1,2})일$/, function (m) { return MONTHS_EN[+m[2] - 1] + " " + m[3] + ", " + m[1]; }],
            [/^글 · (.+)$/, function (m) { return "Words · " + m[1]; }],
            [/^사진 · (.+)$/, function (m) { return "Photos · " + m[1]; }]
        ],
        ja: [
            [/^(\d{4})년 (\d{1,2})월호$/, function (m) { return m[1] + "年" + m[2] + "月号"; }],
            [/^(\d{4})년 (\d{1,2})월호 커버스토리$/, function (m) { return m[1] + "年" + m[2] + "月号 カバーストーリー"; }],
            [/^약 (\d+)분 읽기$/, function (m) { return "約" + m[1] + "分で読めます"; }],
            [/^기사 (\d+)편$/, function (m) { return "記事 " + m[1] + "本"; }],
            [/^(\d+)편$/, function (m) { return m[1] + "本"; }],
            [/^전체 (\d+)편 보기$/, function (m) { return "全" + m[1] + "本を見る"; }],
            [/^이 글의 목차 \((\d+)\)$/, function (m) { return "この記事の目次 (" + m[1] + ")"; }],
            [/^(\d+)번째 사진 보기 \(전체 (\d+)장\)$/, function (m) { return m[1] + "枚目の写真を見る (全" + m[2] + "枚)"; }],
            [/^(\d{1,2})월 (\d)주차 위클리 박스오피스$/, function (m) { return m[1] + "月第" + m[2] + "週 ウィークリー興行成績"; }],
            [/^(\d{1,2})월 개봉작 살펴보기$/, function (m) { return m[1] + "月公開作をチェック"; }],
            [/^(\d{1,2})월 개봉$/, function (m) { return m[1] + "月公開"; }],
            [/^(\d{4})년 (\d{1,2})월 (\d{1,2})일$/, function (m) { return m[1] + "年" + m[2] + "月" + m[3] + "日"; }],
            [/^글 · (.+)$/, function (m) { return "文 · " + m[1]; }],
            [/^사진 · (.+)$/, function (m) { return "写真 · " + m[1]; }]
        ],
        zh: [
            [/^(\d{4})년 (\d{1,2})월호$/, function (m) { return m[1] + "年" + m[2] + "月刊"; }],
            [/^(\d{4})년 (\d{1,2})월호 커버스토리$/, function (m) { return m[1] + "年" + m[2] + "月刊 封面故事"; }],
            [/^약 (\d+)분 읽기$/, function (m) { return "约" + m[1] + "分钟阅读"; }],
            [/^기사 (\d+)편$/, function (m) { return "文章 " + m[1] + "篇"; }],
            [/^(\d+)편$/, function (m) { return m[1] + "篇"; }],
            [/^전체 (\d+)편 보기$/, function (m) { return "查看全部" + m[1] + "篇"; }],
            [/^이 글의 목차 \((\d+)\)$/, function (m) { return "本文目录 (" + m[1] + ")"; }],
            [/^(\d+)번째 사진 보기 \(전체 (\d+)장\)$/, function (m) { return "查看第" + m[1] + "张照片（共" + m[2] + "张）"; }],
            [/^(\d{1,2})월 (\d)주차 위클리 박스오피스$/, function (m) { return m[1] + "月第" + m[2] + "周 每周票房"; }],
            [/^(\d{1,2})월 개봉작 살펴보기$/, function (m) { return m[1] + "月上映影片一览"; }],
            [/^(\d{1,2})월 개봉$/, function (m) { return m[1] + "月上映"; }],
            [/^(\d{4})년 (\d{1,2})월 (\d{1,2})일$/, function (m) { return m[1] + "年" + m[2] + "月" + m[3] + "日"; }],
            [/^글 · (.+)$/, function (m) { return "文 · " + m[1]; }],
            [/^사진 · (.+)$/, function (m) { return "摄影 · " + m[1]; }]
        ]
    };
    var MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    function norm(s) {
        return s.replace(/[ \t\r\f\v\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();
    }

    function lookup(key) {
        var dict = window.I18N_DICT || {};
        if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
        var p = PATTERNS[lang] || [];
        for (var i = 0; i < p.length; i++) {
            var m = key.match(p[i][0]);
            if (m) return p[i][1](m);
        }
        return null;
    }

    function textOf(el) {
        var out = "";
        (function walk(n) {
            for (var c = n.firstChild; c; c = c.nextSibling) {
                if (c.nodeType === 3) out += c.data.replace(/\n/g, " ");
                else if (c.nodeType === 1) {
                    if (c.tagName === "BR") out += "\n";
                    else walk(c);
                }
            }
        })(el);
        return norm(out);
    }

    function inlineOnly(el) {
        var all = el.getElementsByTagName("*");
        for (var i = 0; i < all.length; i++) if (!INLINE[all[i].tagName]) return false;
        return true;
    }

    function setText(el, t) {
        el.textContent = "";
        t.split("\n").forEach(function (line, i) {
            if (i) el.appendChild(document.createElement("br"));
            el.appendChild(document.createTextNode(line));
        });
        el.setAttribute("data-i18n-done", "");
    }

    function translateAttrs(el) {
        for (var i = 0; i < ATTRS.length; i++) {
            var v = el.getAttribute(ATTRS[i]);
            if (v && HANGUL.test(v)) {
                var t = lookup(norm(v));
                if (t != null) el.setAttribute(ATTRS[i], t);
            }
        }
    }

    // Collect (or translate) the text units under a node.
    function visit(node, fn) {
        if (node.nodeType === 3) {
            if (HANGUL.test(node.data)) fn({ type: "text", node: node, key: norm(node.data) });
            return;
        }
        if (node.nodeType !== 1 || SKIP[node.tagName] || node.closest && node.closest(".i18n-switch")) return;
        if ((!collecting && node.hasAttribute("data-i18n-done")) || node.hasAttribute("data-i18n-skip")) return;
        fn({ type: "attrs", node: node });
        var hasKo = HANGUL.test(node.textContent);
        if (!hasKo) { // still visit children for attributes
            for (var c = node.firstElementChild; c; c = c.nextElementSibling) visit(c, fn);
            return;
        }
        if (BLOCKTEXT[node.tagName] && node.firstElementChild && inlineOnly(node) && node.tagName !== "DIV") {
            fn({ type: "el", node: node, key: textOf(node) });
            return;
        }
        var kids = Array.prototype.slice.call(node.childNodes);
        for (var k = 0; k < kids.length; k++) visit(kids[k], fn);
    }

    function apply(node) {
        var fn = function (u) {
            if (u.type === "attrs") return translateAttrs(u.node);
            if (!u.key) return;
            var t = lookup(u.key);
            if (t == null) {
                // A unit with inline children did not match as a whole: try its pieces.
                if (u.type === "el") {
                    u.node.setAttribute("data-i18n-done", "");
                    Array.prototype.slice.call(u.node.childNodes).forEach(function (k) { visitInner(k, fn); });
                }
                return;
            }
            if (u.type === "text") {
                var lead = u.node.data.match(/^\s*/)[0], trail = u.node.data.match(/\s*$/)[0];
                u.node.data = lead + t.replace(/\n/g, " ") + trail;
            } else setText(u.node, t);
        };
        visit(node, fn);
    }
    // children of an already-tried unit: no grouping again, only text nodes and leaf elements
    function visitInner(n, fn) {
        if (n.nodeType === 3) { if (HANGUL.test(n.data)) fn({ type: "text", node: n, key: norm(n.data) }); return; }
        if (n.nodeType !== 1 || SKIP[n.tagName]) return;
        fn({ type: "attrs", node: n });
        Array.prototype.slice.call(n.childNodes).forEach(function (k) { visitInner(k, fn); });
    }

    // Debug / build helper: list every untranslated unit on the page.
    var collecting = false;
    window.__i18nCollect = function () {
        collecting = true;
        var keys = [];
        var seen = {};
        function add(k) { if (k && HANGUL.test(k) && !seen[k]) { seen[k] = 1; keys.push(k); } }
        (function walk(node) {
            visit(node, function (u) {
                if (u.type === "attrs") {
                    ATTRS.forEach(function (a) { var v = u.node.getAttribute(a); if (v && HANGUL.test(v)) add(norm(v)); });
                } else add(u.key);
            });
        })(document.body);
        add(norm(document.title));
        collecting = false;
        return keys;
    };

    function translateTitle() {
        var t = lookup(norm(document.title));
        if (t == null) {
            var parts = document.title.split(" | ").map(function (p) { var x = lookup(norm(p)); return x == null ? p : x; });
            t = parts.join(" | ");
        }
        document.title = t;
    }

    /* ---------------- language menu ---------------- */
    var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9s1.3-6.2 3.9-9z"/></svg>';
    var CARET = '<svg class="i18n-caret" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m3 4.5 3 3 3-3"/></svg>';

    var LABEL = { ko: "언어 선택", en: "Select language", ja: "言語を選択", zh: "选择语言" };

    function buildSwitch() {
        var cur = LANGS.filter(function (l) { return l.code === lang; })[0];
        var wrap = document.createElement("div");
        wrap.className = "i18n-switch";
        wrap.innerHTML =
            '<button type="button" class="i18n-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="' + LABEL[lang] + '">' +
            GLOBE + '<span class="i18n-cur">' + cur.short + "</span>" + CARET + "</button>" +
            '<ul class="i18n-menu" role="listbox" aria-label="' + LABEL[lang] + '">' +
            LANGS.map(function (l) {
                return '<li role="option" aria-selected="' + (l.code === lang) + '"><button type="button" data-lang="' + l.code + '" lang="' + HTML_LANG[l.code] + '">' +
                    '<span class="i18n-code">' + l.short + "</span>" + l.name + "</button></li>";
            }).join("") + "</ul>";
        var btn = wrap.querySelector(".i18n-btn");
        function close() { wrap.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
        btn.addEventListener("click", function (e) {
            e.stopPropagation();
            var open = !wrap.classList.contains("is-open");
            wrap.classList.toggle("is-open", open);
            btn.setAttribute("aria-expanded", String(open));
        });
        wrap.querySelectorAll("[data-lang]").forEach(function (b) {
            b.addEventListener("click", function () {
                var to = b.getAttribute("data-lang");
                close();
                if (to === lang) return;
                try { localStorage.setItem(KEY, to); } catch (e) { /* ignore */ }
                var u = new URL(location.href);
                u.searchParams.delete("lang");
                location.href = u.toString();
            });
        });
        document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(); });
        document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
        return wrap;
    }

    function mountSwitch() {
        document.querySelectorAll(".mk-actions").forEach(function (actions) {
            if (actions.querySelector(".i18n-switch")) return;
            actions.insertBefore(buildSwitch(), actions.firstChild);
        });
    }

    /* ---------------- boot ---------------- */
    function run() {
        mountSwitch();
        if (lang === "ko") return;
        apply(document.body);
        translateTitle();
        root.classList.remove("i18n-pending");
        var busy = false;
        new MutationObserver(function (list) {
            if (busy) return;
            busy = true;
            list.forEach(function (m) {
                m.addedNodes.forEach(function (n) {
                    if (n.nodeType === 1) apply(n);
                    else if (n.nodeType === 3 && n.parentNode) apply(n.parentNode);
                });
                if (m.type === "characterData" && m.target.parentNode) apply(m.target.parentNode);
            });
            busy = false;
        }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    // Other scripts are deferred and build the drawer, footer and cards on DOMContentLoaded;
    // translate right after them.
    document.addEventListener("DOMContentLoaded", function () { setTimeout(run, 0); });
})();
