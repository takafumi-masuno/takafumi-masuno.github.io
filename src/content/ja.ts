import type { Dictionary } from "./types";

export const ja: Dictionary = {
  meta: {
    title: "Takafumi Masuno | フロントエンドエンジニア",
    description:
      "React・TypeScript を中心に、金融・教育・住宅・物流・ゲームなどのシステムを開発してきたフロントエンドエンジニア Takafumi Masuno のポートフォリオです。",
  },
  nav: {
    about: "自己紹介",
    skills: "スキル",
    career: "職務経歴",
    works: "作品",
    switchLanguage: "English",
    skipToContent: "本文へスキップ",
  },
  hero: {
    role: "フロントエンドエンジニア",
    stack: "React・TypeScript",
    catchphrase: "業務を理解して、使われる画面をつくる。",
  },
  about: {
    heading: "自己紹介",
    paragraphs: [
      "SES のフロントエンドエンジニアです。2019年にテスト業務からキャリアを始め、2021年からは React・Angular・TypeScript を使ったフロントエンド開発を中心に、金融・教育・住宅・物流・ゲームなど、さまざまな業界のシステムに関わってきました。",
      "現在はゲーム配信プラットフォームの新規構築と、運送業向けの業務アプリの開発で、フロントエンドの主担当をしています。Claude Code を中心とした AI 駆動開発の仕組みづくりに加え、GA4 と DB の数値から課題を見つけ、改善を提案・実装し、リリース後の数値で検証するところまで取り組んでいます。",
      "新しい技術や気になったことは、実際に触って確かめる性格です。分からないことは分かるまで調べます。テスト業務で身につけた「細かいところに気づく」視点を活かして、品質の高いものづくりを大切にしています。",
    ],
    strengthsHeading: "強み",
    strengths: [
      {
        title: "フロントエンドを一人で担える",
        body: "62画面規模のリプレイスで、ライブラリ選定から設計・実装・AWS へのデプロイまで担当",
      },
      {
        title: "プロダクトの視点",
        body: "数値から課題を見つけ、改善の提案・実装・効果検証まで回す。AI 駆動開発の仕組みづくり",
      },
      {
        title: "品質への意識",
        body: "テスト業務からキャリアを始めた経験と、テストコードの整備",
      },
    ],
  },
  skills: {
    heading: "スキル",
    lead: "業務での経験年数です。並行していた案件の期間は重複して数えていません。",
    lessThanYear: "1年未満",
    notes: {
      aws: "デプロイ・利用が中心",
      go: "一部機能の API を担当",
      python: "業務で約3か月＋個人開発",
    },
    librariesHeading: "業務で使ったライブラリ・ツール",
  },
  career: {
    heading: "職務経歴",
    present: "現在",
    labels: {
      summary: "概要",
      role: "工程・役割",
      tech: "技術",
      achievements: "成果・工夫",
    },
    items: {
      "logistics-app": {
        industry: "物流",
        title: "運送業向け業務アプリの開発",
        summary:
          "運送業向けの業務アプリの開発（SPA＋サーバーレス API）。AI を活用した仕様駆動開発の現場",
        role: "基本設計〜結合テスト／フロントエンド主担当",
        achievements:
          "利用者向け・管理者向けの画面とマスタ管理画面（10種類）を、仕様書の作成から実装・テストまで担当。認証方式の HttpOnly Cookie への段階的な移行、CI/CD（E2E・VRT・DB マイグレーションの自動化）の整備。AI レビュー用のスキルを作成し、チームに共有",
      },
      "game-ec": {
        industry: "ゲーム",
        title: "ゲーム配信プラットフォームの新規構築",
        summary:
          "スマートフォン向けゲーム配信プラットフォームの新規構築。AI を活用した仕様駆動開発の現場",
        role: "基本設計〜結合テスト／フロントエンド主担当（一部機能は API・インフラまで担当）",
        achievements:
          "Claude Code を中心とした AI 駆動開発で、仕様書（OpenSpec）の作成から実装・レビューまで担当。GA4 の計測を設計し、GA4 と DB の数値から課題を見つけて、改善の提案・実装・効果検証を繰り返す。PWA・Web Push、SEO、Sentry によるエラー監視にも対応",
      },
      logistics: {
        industry: "物流",
        title: "配車管理・会計システムのリプレイス",
        summary:
          "運送業向けの配車管理システムと会計システムの刷新（大分類2・中分類10・小分類62画面）",
        role: "詳細設計（マスタ管理画面）〜実装、シナリオテスト、デプロイ、運用保守／フロントエンド担当（基本的に1人で対応）",
        achievements:
          "ライブラリ選定から AWS 環境へのデプロイまでを一人で担当。React-PDF で帳票機能を構築。CI/CD の構築とセキュリティ強化（OIDC・Terraform）。リリース後の不具合修正と運用保守。運送業の業務知識を習得",
      },
      housing: {
        industry: "住宅",
        title: "注文住宅の管理画面",
        summary:
          "注文住宅の管理画面の開発。Web サイトの一部の開発や、ディープラーニング関連のプロジェクト（約3か月）にも参加",
        role: "API 設計〜実装／開発メンバー",
        achievements:
          "基本設計書と XD のデザインをもとに画面を実装。必要な API を設計し、BFF 層を開発",
      },
      document: {
        industry: "業務システム",
        title: "文書管理システム",
        summary: "文書を管理する業務システムの開発（ウォーターフォール）",
        role: "基本設計〜単体テスト、保守／開発メンバー",
        achievements:
          "フロントエンドを基本設計から単体テストまで担当。フロントとバックエンドをつなぐサービス層（Java）も開発。追加機能の開発と保守",
      },
      elearning: {
        industry: "教育",
        title: "E ラーニングシステム",
        summary: "E ラーニングシステムのフロントエンド開発",
        role: "実装・テスト／開発メンバー",
        achievements:
          "Rails で書かれていた画面を React・TypeScript で SPA 化。RTL と Jest でテストコードを追加・修正",
      },
      finance: {
        industry: "金融・保険",
        title: "システムのテスト・開発支援",
        summary:
          "保険会社の代理店向けシステムや Web サイト、国際送金関連システムのテスト・開発支援",
        role: "単体テスト・打鍵テスト・リリース作業／テスター・開発支援",
        achievements:
          "マルチデバイスでのテストを実施。VBA で作業を効率化。ログや JSON を確認して不具合の調査を支援",
      },
    },
  },
  works: {
    heading: "作品",
    labels: {
      demo: "デモを見る",
      source: "GitHub でソースを見る",
    },
    items: {
      "invoice-generator": {
        title: "見積書・請求書ジェネレーター",
        body: "見積書と適格請求書（インボイス）をブラウザだけで作成し、PDF で出力できる Web アプリです。登録は不要で、入力したデータは外部に送信しません。インボイス制度の記載事項と端数処理を調べて設計し、E2E テストとアクセシビリティ検査を CI で実行しています。",
      },
      "patch-notice": {
        title: "Patch Notice（脆弱性情報サイト）",
        body: "情シスが社内への周知に使える、脆弱性とアップデートの情報サイトです。公式の情報源から6時間ごとに自動で取得し、緊急度と社員向けの周知文はコードの規則で決めます。AI（Claude）は事実の要約だけを担当し、検証に通った要約だけを載せます。情報源は利用条件を確認して選び、E2E テストとアクセシビリティ検査を CI で実行しています。",
      },
      portfolio: {
        title: "このサイト",
        body: "Next.js・TypeScript で作成。静的出力で、日本語と英語に対応しています。",
      },
    },
  },
  footer: {
    github: "GitHub",
  },
};
