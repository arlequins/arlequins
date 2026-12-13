# Wonho An · AI agents, developer tools & full-stack products

**東京を中心に、AIエージェント開発、評価基盤、開発生産性向上に携わる仕事を探しています。韓国での勤務も可能です。**

[日本語のポートフォリオ](https://arlequins.github.io/beat/ja/)　·　[한국어 포트폴리오](https://arlequins.github.io/beat/ko/)　·　[English](https://arlequins.github.io/beat/)　·　[採用のご相談 / 채용 문의](mailto:harlequin.beat@gmail.com)

個人開発では、課題を見つけて試作し、実装からAWSでの運用まで一人で担当しています。AIの回答を改善したときに、以前は引用できた資料が抜けていないか。同じ質問セットで繰り返し確かめ、失敗の理由をケース別に記録する[評価ハーネス](https://github.com/arlequins/template-knowledge-agent/blob/main/apps/indexer/src/evaluate-pilot-answers.ts)を作りました。

日本と韓国で開発経験を積み、テックリードも務めました。東京を拠点に、プロダクトエンジニアやテックリードのご相談も歓迎しています。[LinkedInで経歴を見る](https://www.linkedin.com/in/wonho-an-6432251a/?locale=ja-JP)

[評価ハーネスの検証結果と再現手順](evaluation.md) — 12問を使い、回答漏れ・引用漏れ・出典違いを個別に再現した28件すべてで、該当する質問と原因を特定できました。

### 設計と実装から見る4つの個人プロジェクト

| プロジェクト | 設計で重視したこと | コード |
| --- | --- | --- |
| [Beat Agent](https://github.com/arlequins/beat-agent) | AIの回答に参照資料のバージョンを記録し、資料の更新後も根拠をたどれるように設計。 | [保存と復元](https://github.com/arlequins/beat-agent/blob/main/docs/s3-primary-architecture.md) |
| [Knowledge Agent Template](https://github.com/arlequins/template-knowledge-agent) | 文書検索を使うチャットの回答を、共通の質問セットで繰り返し評価。 | [評価処理](https://github.com/arlequins/template-knowledge-agent/blob/main/apps/indexer/src/evaluate-pilot-answers.ts) |
| [Beat](https://github.com/arlequins/beat) | 記事は静的に配信。管理APIを更新している間も読めるようにし、誤更新に備えてデータの復元をテスト。 | [復元テスト](https://github.com/arlequins/beat/blob/main/apps/api/src/state-recovery.test.ts) |
| [LINE UR](https://github.com/arlequins/line-ur-bot) | 東京・神奈川・千葉の空室を監視。通知履歴で重複を抑え、家賃の比較はリクエスト時だけ実行。 | [空室の判定](https://github.com/arlequins/line-ur-bot/blob/main/functions/src/application/rentals/monitor-rentals.ts) |

### 한국에서도 일할 수 있습니다

한국과 일본에서 개발자로 일했고 테크 리드도 맡았습니다. 현재 도쿄에 거주하며 개인 프로젝트는 기획부터 AWS 배포와 운영까지 혼자 맡습니다. AI 비서가 참조한 문서 버전을 추적하고, 답변에서 인용이 빠지는 경우를 반복 검증하는 평가 하네스를 만들었습니다. 한국에서도 AI 에이전트·개발 도구·풀스택 개발과 테크 리드 제안을 환영합니다.

[합성 오류 28건 검증 결과와 재현 코드](evaluation.md) · [LinkedIn 경력 보기](https://www.linkedin.com/in/wonho-an-6432251a/?locale=ko-KR) · [한국어로 프로젝트 보기](https://arlequins.github.io/beat/ko/) · [이메일로 포지션 제안하기](mailto:harlequin.beat@gmail.com)

### Open to roles in Tokyo and Korea

I build and operate AI tools independently, from the first prototype to deployment on AWS. My projects include a document-grounded assistant and an LLM evaluation harness that reports citation failures by test case. As a former tech lead, I welcome applied AI, developer productivity, full-stack and technical lead roles.

[How I tested the evaluator](evaluation.md) · [LinkedIn](https://www.linkedin.com/in/wonho-an-6432251a/) · **[harlequin.beat@gmail.com](mailto:harlequin.beat@gmail.com)**
