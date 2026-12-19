// GitHub風のアラート記法（> [!NOTE] など）を色付きの引用に変換する
const types = {
  NOTE: ['ℹ️ Note', '#0969da'],
  TIP: ['💡 Tip', '#1a7f37'],
  IMPORTANT: ['📌 Important', '#8250df'],
  WARNING: ['⚠️ Warning', '#9a6700'],
  CAUTION: ['🛑 Caution', '#cf222e'],
};

hexo.extend.filter.register('after_post_render', (data) => {
  data.content = data.content.replace(
    /<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:<br\s*\/?>|\s)*([\s\S]*?)<\/blockquote>/g,
    (_, type, body) => {
      const [label, color] = types[type];
      // テーマ側の色指定が !important なので、こちらにも付けないと打ち消される
      return `<blockquote style="border-left: 4px solid ${color} !important; background: ${color}14 !important; border-radius: 0 6px 6px 0;">`
        + `<p><strong style="color: ${color};">${label}</strong></p>\n<p>${body}</blockquote>`;
    }
  );
  return data;
});
