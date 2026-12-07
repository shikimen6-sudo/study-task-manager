
# 学習タスク管理アプリ

## 1. アプリ概要

日々の学習内容を登録し、進捗状況を管理するWebアプリです。

学習タスクの追加・削除・完了管理を行い、学習状況を分かりやすく確認できます。

## 2. 使用技術

- HTML
- CSS
- JavaScript
- Firebase Authentication（匿名認証）
- Cloud Firestore

## 3. 主な機能

- 学習タスクの登録
- 登録したタスクの一覧表示
- タスクの完了・未完了の切り替え
- タスクの削除
- タスクの合計・完了・未完了件数の表示
- Firestoreへのデータ保存
- ブラウザ再読み込み後のデータ復元

## 4. データベース構成

Cloud Firestoreを使用しています。

users
  └─ ユーザーID
      └─ tasks
          └─ タスクID
              ├─ taskName
              ├─ completed
              └─ createdAt

Firebase Authenticationの匿名認証を利用し、
ユーザーごとにタスクを管理しています。

## 5. セキュリティ

Firestore Security Rulesを設定し、
認証されたユーザーが自分のタスクのみ
操作できるようにしています。

## 6. 制作目的

HTML・CSS・JavaScriptの基礎学習に加え、
Firebaseを利用したデータベース連携を学ぶことを
目的として制作しました。

## 7. 公開URL

https://shikimen6-sudo.github.io/study-task-manager/

## 8. アプリ画面

![学習タスク管理アプリ](images/screenshot.png)
