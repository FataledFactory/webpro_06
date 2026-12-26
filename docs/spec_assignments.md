# 大学課題管理システム 開発者向け仕様書

## 1. システム概要

課題名、科目名、提出状況、提出期限を管理するWebアプリケーション。
大学課題の一覧表示、詳細表示、追加、編集、削除ができる。

## 2. データ構造

データは `assignments` 配列に保存する。
データはサーバーの起動中のみ保持され、再起動すると初期状態に戻る。

| 項目 | 型 | 内容 |
|---|---|---|
| id | number | 大学課題を識別する番号 |
| title | string | 課題名 |
| subject | string | 科目名 |
| status | string | 提出状況 |
| deadline | string | 提出期限（YYYY-MM-DD） |

## 3. HTTPメソッドとURL

| メソッド | URL | 内容 |
|---|---|---|
| GET | `/assignments` | 一覧表示 |
| GET | `/assignment_detail?id=1` | 詳細表示 |
| GET | `/assignment_edit?id=1` | 編集画面表示 |
| GET | `/public/assignment_add.html` | 登録画面表示 |
| POST | `/assignment_add` | 追加 |
| POST | `/assignment_update` | 更新 |
| POST | `/assignment_delete` | 削除 |

## 4. ページ遷移

```mermaid
flowchart TD
    A[大学課題一覧] --> B[詳細画面]
    A --> C[編集画面]
    A --> D[登録画面]
    B --> C
    C -->|更新| A
    D -->|登録| A
    A -->|削除| A
    B -->|一覧に戻る| A
    C -->|一覧に戻る| A
```

## 5. 各処理の説明

### 一覧表示

`assignments` 配列を `assignments.ejs` に渡して、大学課題一覧を表示する。

### 詳細表示

URLからIDを受け取り、`assignments.find((item) => item.id === id)` で一致する大学課題を探す。
見つからない場合は404を返す。
見つかった場合は `assignment_detail.ejs` を表示する。

### 追加

フォームの入力内容から新しい大学課題データを作る。
`assignments.push()` で追加し、一覧画面に戻る。

### 編集

IDで大学課題を探し、フォームの入力内容で各項目を更新する。
更新後は一覧画面に戻る。

### 削除

IDで大学課題の位置を調べ、`assignments.splice()` で削除する。
削除後は一覧画面に戻る。