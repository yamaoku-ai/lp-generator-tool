"use client";

import { useState } from "react";

export default function Home() {
  const [easyMode, setEasyMode] = useState(true);

  const [productName, setProductName] = useState("");
  const [target, setTarget] = useState("");
  const [problem, setProblem] = useState("");

  const [benefit, setBenefit] = useState("");
  const [offer, setOffer] = useState("");
  const [cta, setCta] = useState("");
  const [design, setDesign] = useState("");
  const [memo, setMemo] = useState("");

  const [splitCount, setSplitCount] = useState("auto");

  const [result, setResult] = useState("");

  const autoBenefit =
    benefit || "入力内容から最適なベネフィットを短く自動生成してください";

  const autoOffer =
    offer || "CV率が高くなるオファーを短く自動生成してください";

  const autoCta =
    cta || "最適なCTA文言を短く自動生成してください";

  const autoDesign =
    design || "ターゲットに最適なLPデザインを短く自動生成してください";

  const splitRule =
    splitCount === "auto"
      ? "内容量から最適な分割数を判断してください。基本は3〜4分割、最大10分割まで。"
      : `${splitCount}分割でLPを構成してください。`;

  const generatePrompt = () => {
    const prompt = `
# LP構成生成プロンプト

あなたはプロのマーケター兼プロのLPデザイナーです。

以下の商品情報をもとに、
CV率の高いスマホLPを設計してください。

━━━━━━━━━━━━━━━
【商品情報】
━━━━━━━━━━━━━━━

■ 商品名
${productName}

■ ターゲット
${target}

■ 悩み
${problem}

■ ベネフィット
${autoBenefit}

■ オファー
${autoOffer}

■ CTA
${autoCta}

■ デザイン
${autoDesign}

■ 備考
${memo}

━━━━━━━━━━━━━━━
【分割ルール】
━━━━━━━━━━━━━━━

${splitRule}

LPは長くしすぎないでください。

・1セクション1メッセージ
・文章は短く
・説明しすぎない
・スマホで読みやすく
・重要な訴求だけに絞る

━━━━━━━━━━━━━━━
【LP構成ルール】
━━━━━━━━━━━━━━━

基本構成：

1. ファーストビュー
2. 悩み・共感
3. 解決策・ベネフィット
4. 実績・信頼
5. オファー・CTA

必要に応じて追加してください。

━━━━━━━━━━━━━━━
【デザイン統一ルール】
━━━━━━━━━━━━━━━

LPは複数画像を縦に結合して完成させます。

そのため、
すべてのセクションで以下を統一してください。

・同じブランドカラー
・同じ世界観
・同じデザインテイスト
・同じフォント感
・同じ余白感
・同じCTAボタンデザイン
・自然につながる上下余白
・自然につながる背景デザイン
・セクション切替が不自然にならない構成

各セクションは、
「単体画像」ではなく、
「1本のLPの一部」
としてデザインしてください。

━━━━━━━━━━━━━━━
【アイコン・装飾統一ルール】
━━━━━━━━━━━━━━━

・アイコンのテイストを統一
・線幅統一
・色統一
・装飾を増やしすぎない
・背景ルール統一
・同じデザインシステムで作る
・人物イラストの絵柄を変えない

━━━━━━━━━━━━━━━
【画像生成ルール】
━━━━━━━━━━━━━━━

・スマホLP
・1080x1920
・縦長
・日本語
・高CV率
・余白多め
・読みやすい
・上下接続自然
・画像結合しても違和感なし

━━━━━━━━━━━━━━━
【セクション別プロンプト作成ルール】
━━━━━━━━━━━━━━━

各セクションの画像生成プロンプトには、
必ず以下を入れてください。

・共通ブランドカラー
・共通フォント感
・共通アイコンルール
・共通背景ルール
・前後セクションと自然につながる上下デザイン
・縦結合しても違和感がない構成
・LP全体の統一感

━━━━━━━━━━━━━━━
【出力形式】
━━━━━━━━━━━━━━━

# LPタイプ

# ターゲット心理分析

# 推奨分割数

# 共通デザインシステム

# LP構成

# セクションごとの役割

# セクション別画像生成プロンプト

# CTA改善案

# CV率改善案
`;

    setResult(prompt);
  };

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">
          AI LP生成ツール
        </h1>

        <p className="text-zinc-400 mb-8">
          LP構成・画像生成プロンプトを自動生成
        </p>

        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setEasyMode(true)}
            className={`px-4 py-2 rounded ${
              easyMode
                ? "bg-white text-black"
                : "bg-zinc-800 text-white"
            }`}
          >
            初心者モード
          </button>

          <button
            onClick={() => setEasyMode(false)}
            className={`px-4 py-2 rounded ${
              !easyMode
                ? "bg-white text-black"
                : "bg-zinc-800 text-white"
            }`}
          >
            プロモード
          </button>
        </div>

        <div className="grid gap-6">

          <div>
            <label className="block mb-2 font-bold">
              商品名
            </label>

            <input
              className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
              placeholder="例：AI副業スクール"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-bold">
              ターゲット
            </label>

            <textarea
              className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
              placeholder="例：30代会社員、収入不安がある人"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-bold">
              悩み
            </label>

            <textarea
              className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
              placeholder="例：給料が上がらない、副業したい"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-bold">
              分割枚数
            </label>

            <p className="text-sm text-zinc-500 mb-2">
              未選択ならAIが最適な枚数を判断
            </p>

            <select
              value={splitCount}
              onChange={(e) => setSplitCount(e.target.value)}
              className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
            >
              <option value="auto">AI自動判断</option>

              {[...Array(10)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}枚
                </option>
              ))}
            </select>
          </div>

          {!easyMode && (
            <>
              <div>
                <label className="block mb-2 font-bold">
                  ベネフィット
                </label>

                <p className="text-sm text-zinc-500 mb-2">
                  得られる未来
                </p>

                <textarea
                  className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
                  placeholder="未入力ならAI自動生成"
                  value={benefit}
                  onChange={(e) => setBenefit(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 font-bold">
                  オファー
                </label>

                <p className="text-sm text-zinc-500 mb-2">
                  特典・条件
                </p>

                <textarea
                  className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
                  placeholder="未入力ならAI自動生成"
                  value={offer}
                  onChange={(e) => setOffer(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 font-bold">
                  CTA
                </label>

                <p className="text-sm text-zinc-500 mb-2">
                  行動ボタン
                </p>

                <textarea
                  className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
                  placeholder="未入力ならAI自動生成"
                  value={cta}
                  onChange={(e) => setCta(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 font-bold">
                  デザイン
                </label>

                <p className="text-sm text-zinc-500 mb-2">
                  見た目
                </p>

                <textarea
                  className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
                  placeholder="未入力ならAI自動生成"
                  value={design}
                  onChange={(e) => setDesign(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 font-bold">
                  備考
                </label>

                <p className="text-sm text-zinc-500 mb-2">
                  細かい指示・追加要望
                </p>

                <textarea
                  className="w-full p-4 rounded bg-zinc-900 border border-zinc-700"
                  placeholder="例：女性向け、高級感重視"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                />
              </div>
            </>
          )}

          <button
            onClick={generatePrompt}
            className="bg-white text-black font-bold py-4 rounded hover:bg-zinc-300 transition"
          >
            LP構成プロンプト生成
          </button>
        </div>

        {result && (
          <div className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">
                生成結果
              </h2>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(result);
                  alert("コピーしました");
                }}
                className="bg-zinc-800 px-4 py-2 rounded hover:bg-zinc-700"
              >
                コピー
              </button>
            </div>

            <textarea
              className="w-full h-[900px] p-4 rounded bg-zinc-900 border border-zinc-700"
              value={result}
              readOnly
            />
          </div>
        )}
      </div>
    </main>
  );
}