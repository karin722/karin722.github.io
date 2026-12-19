// 記事ページの読みやすさを調整する（テーマ本体は編集せず、CSS を上書きする）
// テーマ側に !important があるものは、こちらにも付ける必要がある
hexo.extend.injector.register('head_end', `<style>
/* 本文の幅: 1行が長くなりすぎないようにする */
body .post-container .post-detail {
  flex: 1 0 auto;
  width: 100%;
  max-width: 840px;
}

/* 文字と段落 */
body .post-detail .post-content p,
body .post-detail .post-content li {
  font-size: 16px;
  line-height: 1.9;
  letter-spacing: 0.03em;
}
body .post-detail .post-content p { margin-bottom: 1.5em; }
body .post-detail .post-content ul,
body .post-detail .post-content ol { margin-bottom: 1.5em; }

/* 見出し: 階層がひと目で分かるようにする */
body .post-container .post-detail .post-content h2,
body .post-container .post-detail .post-content h3,
body .post-container .post-detail .post-content h4 {
  display: block !important;
  background: none !important;
  padding: 0;
  line-height: 1.5;
}
body .post-container .post-detail .post-content h2 {
  font-size: 24px;
  margin: 64px 0 24px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--accent-first);
}
body .post-container .post-detail .post-content h3 {
  font-size: 20px;
  margin: 48px 0 20px;
  padding: 4px 0 4px 12px;
  border-left: 5px solid var(--accent-first);
}
body .post-container .post-detail .post-content h4 {
  font-size: 17px;
  margin: 36px 0 12px;
  padding-bottom: 6px;
  border-bottom: 1px dashed var(--content-second);
}
/* 見出しが続くときは余白を詰める */
body .post-container .post-detail .post-content h2 + h3,
body .post-container .post-detail .post-content h3 + h4 { margin-top: 0; }
body .post-container .post-detail .post-content > h2:first-child { margin-top: 0; }

/* 区切り線 */
body .post-detail .post-content hr { margin: 56px 0; }

/* 引用: 背景を薄くして文字を読みやすくする（アラートは alerts.js の色が優先される） */
body .post-detail .post-content blockquote {
  background: #0184bb0d !important;
  border-radius: 0 6px 6px 0;
  margin-bottom: 1.5em;
}
body .post-detail .post-content blockquote > :last-child { margin-bottom: 0; }

/* ツイート埋め込み: 左詰めにして、前後の本文と間隔をあける */
body .post-detail .post-content .twitter-tweet {
  margin: 20px auto 28px 0 !important;
}

/* 表: 下に余白を足し、画面が狭いときは横スクロール */
body .post-detail .post-content table { margin-bottom: 1.5em; }
@media (max-width: 600px) {
  body .post-container .post-detail { padding-left: 16px; padding-right: 16px; }
  body .post-detail .post-content table { display: block; }
}
</style>`);
