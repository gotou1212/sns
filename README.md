# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## 投稿の検索

検索欄にキーワードを入力し、検索ボタンまたは Enter で検索結果画面を開きます。現在は既存の投稿一覧 API (`GET /posts/`) から取得した投稿をブラウザーで絞り込みます。投稿本文、ユーザー名、投稿 ID を対象とし、英字の大文字・小文字を区別しません。検索専用 API やページネーションにはまだ対応していません。

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
