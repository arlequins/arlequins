# Wonho An / 안원호 / 安 原浩

**Software Engineer at IDOM · Applied AI, LLM evaluation & developer tools**

東京在住。東京・韓国のいずれでも勤務可能です。AIエージェント開発、評価基盤、プロダクト開発、テックリードのご相談を歓迎します。

[日本語のポートフォリオ](https://arlequins.github.io/beat/ja/)　·　[한국어 포트폴리오](https://arlequins.github.io/beat/ko/)　·　[English](https://arlequins.github.io/beat/)　·　[採用のご相談 / 채용 문의](mailto:harlequin.beat@gmail.com)

個人開発では、課題を見つけて試作し、実装からAWSでの運用まで一人で担当しています。AIの回答を改善したときに、以前は引用できた資料が抜けていないか。同じ質問セットで繰り返し確かめ、失敗の理由をケース別に記録する[評価ハーネス](https://github.com/arlequins/template-knowledge-agent/blob/main/apps/indexer/src/evaluate-pilot-answers.ts)を作りました。

韓国でWeb開発を始め、2017年から日本で働いています。ゆこゆこで開発チームリーダー、モンスターラボでテックリードを経験し、2025年1月にIDOMに入社しました。ベトナムやバングラデシュのエンジニアとの協業経験もあります。[LinkedInで経歴を見る](https://www.linkedin.com/in/wonho-an-6432251a/?locale=ja-JP)

**Tools**　TypeScript, React, Next.js, Java, Spring Boot, Python, AWS, Terraform

[評価ハーネスの検証結果と再現手順](evaluation.md) — 12問を使い、回答漏れ・引用漏れ・出典違いを個別に再現した28件すべてで、該当する質問と原因を特定できました。

### 設計と実装から見る4つの個人プロジェクト

| プロジェクト | 設計で重視したこと | コード |
| --- | --- | --- |
| [Beat Agent](https://github.com/arlequins/beat-agent) | AIの回答に参照資料のバージョンを記録し、資料の更新後も根拠をたどれるように設計。 | [保存と復元](https://github.com/arlequins/beat-agent/blob/main/docs/s3-primary-architecture.md) |
| [Knowledge Agent Template](https://github.com/arlequins/template-knowledge-agent) | 文書検索を使うチャットの回答を、共通の質問セットで繰り返し評価。 | [評価処理](https://github.com/arlequins/template-knowledge-agent/blob/main/apps/indexer/src/evaluate-pilot-answers.ts) |
| [Beat](https://github.com/arlequins/beat) | 記事は静的に配信。管理APIを更新している間も読めるようにし、誤更新に備えてデータの復元をテスト。 | [復元テスト](https://github.com/arlequins/beat/blob/main/apps/api/src/state-recovery.test.ts) |
| [LINE UR](https://github.com/arlequins/line-ur-bot) | 東京・神奈川・千葉の空室を監視。通知履歴で重複を抑え、家賃の比較はリクエスト時だけ実行。 | [空室の判定](https://github.com/arlequins/line-ur-bot/blob/main/functions/src/application/rentals/monitor-rentals.ts) |

### 한국에서도 일할 수 있습니다

한국에서 웹 개발을 시작해 2017년 일본으로 옮겼습니다. 유코유코에서 개발팀 리더, 몬스터랩에서 테크 리드를 거쳐 2025년 1월부터 IDOM에서 개발하고 있습니다. 개인 프로젝트는 기획부터 AWS 운영까지 직접 맡습니다. AI 비서가 어떤 문서 버전을 읽었는지 추적하고, 검색 방식을 바꾼 후 인용이 누락되는지 같은 질문으로 검증합니다. 도쿄 또는 한국에서 AI 엔지니어링, 개발 도구, 제품 개발과 테크 리드 제안을 받습니다.

[합성 오류 28건 검증 결과와 재현 코드](evaluation.md) · [LinkedIn 경력 보기](https://www.linkedin.com/in/wonho-an-6432251a/?locale=ko-KR) · [한국어로 프로젝트 보기](https://arlequins.github.io/beat/ko/) · [이메일로 포지션 제안하기](mailto:harlequin.beat@gmail.com)

### Open to roles in Tokyo and Korea

I started in Korea and moved to Japan in 2017. I led a development team at Yukoyuko and worked as a tech lead at Monstarlab before joining IDOM in January 2025. I build and run my own products on AWS. To test my RAG evaluator, I injected 28 faults across 12 questions and checked that it identified each case and failure type. I welcome applied AI, developer tooling, product engineering and tech lead opportunities in either Tokyo or Korea.

[How I tested the evaluator](evaluation.md) · [LinkedIn](https://www.linkedin.com/in/wonho-an-6432251a/) · **[harlequin.beat@gmail.com](mailto:harlequin.beat@gmail.com)**
