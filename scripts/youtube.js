// {% youtube %} タグの埋め込みを本文の幅いっぱい（16:9）で表示する
// タグが出力する iframe にはサイズ指定がなく、そのままだと 300x150px になる
hexo.extend.injector.register('head_end', `<style>
.video-container iframe {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  margin-bottom: 1em;
}
</style>`);
