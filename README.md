# Wonho An · Full-stack engineer

**東京を拠点に、フルスタック・バックエンドのポジションを探しています。韓国での勤務も可能です。**

[日本語のポートフォリオ](https://arlequins.github.io/beat/ja/)　·　[한국어 포트폴리오](https://arlequins.github.io/beat/ko/)　·　[English](https://arlequins.github.io/beat/)　·　[採用のご相談 / 채용 문의](mailto:harlequin.beat@gmail.com)

首都圏で部屋を探すとき、いくつもの団地の空室情報を毎日確認するのは手間です。そこで、希望する団地に空きが出るとLINEに届く仕組みを作りました。こうした日常の課題を起点に、画面設計からAPIの実装、クラウド運用まで手がけています。

### 設計と実装から見る4つのプロジェクト

| プロジェクト | 設計で重視したこと | コード |
| --- | --- | --- |
| [Beat](https://github.com/arlequins/beat) | 記事は静的に配信。管理APIを更新している間も読めるようにし、誤更新に備えてデータの復元をテスト。 | [復元テスト](https://github.com/arlequins/beat/blob/main/apps/api/src/state-recovery.test.ts) |
| [LINE UR](https://github.com/arlequins/line-ur-bot) | 東京・神奈川・千葉の空室を監視。通知履歴で重複を抑え、家賃の比較はリクエスト時だけ実行。 | [空室の判定](https://github.com/arlequins/line-ur-bot/blob/main/functions/src/application/rentals/monitor-rentals.ts) |
| [Beat Agent](https://github.com/arlequins/beat-agent) | AIの回答に参照資料のバージョンを記録し、資料の更新後も根拠をたどれるように設計。 | [保存と復元](https://github.com/arlequins/beat-agent/blob/main/docs/s3-primary-architecture.md) |
| [Knowledge Agent Template](https://github.com/arlequins/template-knowledge-agent) | 文書検索を使うチャットの回答を、共通の質問セットで繰り返し評価。 | [評価処理](https://github.com/arlequins/template-knowledge-agent/blob/main/apps/indexer/src/evaluate-pilot-answers.ts) |

### 한국에서도 일할 수 있습니다

도쿄에서 TypeScript와 AWS로 웹 서비스를 개발하고 운영합니다. 한국에서도 풀스택·백엔드 포지션을 찾고 있습니다. 매물 알림의 중복을 줄이는 일부터 AI가 인용한 문서의 버전을 추적하는 일까지, 서비스를 실제로 쓰면서 드러나는 문제를 해결하는 데 관심이 있습니다.

[한국어로 프로젝트 보기](https://arlequins.github.io/beat/ko/) · [이메일로 포지션 제안하기](mailto:harlequin.beat@gmail.com)

### Open to roles in Tokyo and Korea

I build and operate web products with TypeScript, Next.js and AWS. I’m looking for a full-stack or backend role where I can own features from the first user interaction through deployment and recovery.

**[harlequin.beat@gmail.com](mailto:harlequin.beat@gmail.com)**
