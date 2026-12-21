<div>
    <a href="./README.md"><img src="https://img.shields.io/badge/中文-gray?style=flat-square" alt="Chinese"></a>
    <a href="./README.en.md"><img src="https://img.shields.io/badge/English-gray?style=flat-square" alt="English"></a>
    <a href="./README.ja.md"><img src="https://img.shields.io/badge/日本語-373A40?style=flat-square" alt="Japanese"></a>
</div>

---

# Endspace Theme For NotionNext

[![Awesome Arknights Endfield](https://github.com/palmcivet/awesome-arknights-endfield/blob/main/assets/badge.svg?raw=true)](https://github.com/palmcivet/awesome-arknights-endfield)

> 『アークナイツ：エンドフィールド』の視覚的な美学にインスパイアされたNotionNextテーマ。

**Endspace**は、個人ブログに未来主義とインダストリアルSFの独特な雰囲気をもたらすことを目指した、非常にスタイリッシュなNotionNextテーマです。そのUIデザインは、[『アークナイツ：エンドフィールド』公式サイト](https://endfield.hypergryph.com/)のビジュアルスタイルに深く敬意を表しており。

## ✨ 特徴

- **インダストリアルSFデザイン**：厳格なレイアウト、等幅フォント、およびテクノロジー感のある装飾要素を採用。
- **没入型ローディング体験**：システム初期化ステップとスキャンアニメーションを含むカスタムローディングシーケンス。
- **統合メディア再生**：音楽プレーヤーコンポーネントを内蔵。
- **レスポンシブレイアウト**：デスクトップおよびモバイルでの閲覧体験向けに深く最適化されています。

## 🚀 インストールと使用法

本テーマのソースコードは `theme` ブランチにあります。

**操作音**はテーマに含まれています。`themes/endspace/interface.wav` をそのまま残してサイトを再ビルドしてください。`public` へのコピーは不要です。クリック、開閉、メニュー切り替えの操作音は初期設定で有効です。訪問者は右下のスピーカーボタンで消音できます。サイト全体で無効にするには、テーマの `config.js` で `ENDSPACE_INTERACTION_SOUNDS: false` を設定してください。音楽プレーヤーには影響しません。

1.  **テーマのダウンロード**：本リポジトリの `theme` ブランチからすべてのファイルをダウンロードしてください。
2.  **インストール**：ダウンロードしたファイルをNotionNextプロジェクトの `themes` フォルダに配置し、フォルダ名を `endspace` に変更してください（パスは `themes/endspace` となります）。
3.  **依存関係のインストール**：Endspaceテーマは `@tabler/icons-react` と `remixicon-react` アイコンライブラリに依存しています。NotionNextプロジェクトのルートの `package.json` に以下の依存関係が含まれていることを確認してください：
   ```json
   "@tabler/icons-react": "^3.36.1",
   "remixicon-react": "^1.0.0"
   ```
   その後、`npm install` または `yarn install` を実行して依存関係をインストールしてください。
4.  **有効化**：NotionNextの環境変数または設定ファイルを変更し、`THEME` を `endspace` に設定することで有効になります。

## 💡 よくある質問 (Q&A)

### NotionNextとは何ですか？

NotionNextは、Notion APIに基づく静的ブログジェネレーターであり、ユーザーがNotionデータベースを通じて直接ブログコンテンツを作成および管理できるようにします。

👉 [NotionNext 公式ドキュメント](https://notionnext.tangly1024.com/)

### テーマの設定方法は？

テーマの設定やカスタマイズ方法については、公式ドキュメントを参照してください：

👉 [カスタムテーマガイド](https://docs.tangly1024.com/article/your-own-theme)

## 💖 サポートと寄付

Endspaceを気に入っていただけたら、ぜひサポートをお願いします！あなたの応援が私の原動力です。(╹▽╹)

- [Afdian (愛发电)](https://afdian.com/a/cloud09)
- [Patreon](https://www.patreon.com/cloud09_official)
