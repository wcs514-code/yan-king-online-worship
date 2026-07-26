"use client";

import { FormEvent, useState } from "react";

const steps = [
  { href: "#sermon", number: "01", label: "聆聽證道" },
  { href: "#slides", number: "02", label: "崇拜投影片" },
  { href: "#order", number: "03", label: "崇拜程序" },
  { href: "#attendance", number: "04", label: "崇拜報到" },
  { href: "#prayer", number: "05", label: "代禱事項" },
];

type FormState = "idle" | "sending" | "success" | "error";

function Notice({ state, success }: { state: FormState; success: string }) {
  if (state === "success") return <p className="form-notice success" role="status">{success}</p>;
  if (state === "error") return <p className="form-notice error" role="alert">未能送出，請稍後再試。</p>;
  return null;
}

export default function Home() {
  const [attendanceState, setAttendanceState] = useState<FormState>("idle");
  const [prayerState, setPrayerState] = useState<FormState>("idle");

  async function submitForm(
    event: FormEvent<HTMLFormElement>,
    endpoint: string,
    setState: (state: FormState) => void,
  ) {
    event.preventDefault();
    setState("sending");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("submit failed");
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="返回頁首">
          <span className="brand-mark">恩</span>
          <span><strong>基督教協基會恩景堂</strong><small>YAN KING CHURCH</small></span>
        </a>
        <a className="header-link" href="#attendance">崇拜報到</a>
      </header>

      <section className="hero" id="top">
        <div className="storm-line" aria-hidden="true" />
        <div className="hero-inner">
          <p className="eyebrow">2026年7月26日 · 主日上午11時</p>
          <h1>風雨中，<br /><em>仍然同心敬拜</em></h1>
          <p className="hero-copy">
            因颱風關係，今天未能回到教會實體崇拜。無論身處何方，
            讓我們一同安靜、聆聽神的話，彼此記念。
          </p>
          <a className="primary-button" href="#sermon">開始參與崇拜 <span>↓</span></a>
        </div>
        <blockquote>「主在聖殿中，普天下的人在祂面前都當肅敬靜默。」</blockquote>
      </section>

      <nav className="journey" aria-label="崇拜內容">
        {steps.map((step) => (
          <a href={step.href} key={step.number}>
            <span>{step.number}</span>{step.label}
          </a>
        ))}
      </nav>

      <section className="content-section sermon-section" id="sermon">
        <div className="section-heading">
          <p>01 · 證道信息</p>
          <h2>教會三寶：<br />同工、領袖、會眾</h2>
          <div className="meta"><span>腓立比書 2:12–30</span><span>胡志成牧師</span></div>
        </div>
        <div className="video-wrap">
          <iframe
            src="https://www.youtube-nocookie.com/embed/tTSIR2IdlmM"
            title="教會三寶：同工、領袖、會眾 — 胡志成牧師"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>

      <section className="content-section resource-section" id="slides">
        <div className="resource-copy">
          <p className="section-number">02 · 崇拜投影片</p>
          <h2>跟隨投影片<br />一同敬拜</h2>
          <p>可在頁內翻閱完整崇拜投影片，亦可下載 PowerPoint 或 PDF。</p>
          <div className="button-row">
            <a className="dark-button" href="/resources/worship-slides-2026-07-26.pdf" target="_blank">開啟投影片</a>
            <a className="text-button" href="/resources/worship-slides-2026-07-26.pptx" download>下載 PPT</a>
          </div>
        </div>
        <iframe className="document-frame" src="/resources/worship-slides-2026-07-26.pdf#view=FitH" title="崇拜投影片" />
      </section>

      <section className="content-section resource-section reverse" id="order">
        <div className="resource-copy">
          <p className="section-number">03 · 崇拜程序</p>
          <h2>按程序預備心靈</h2>
          <p>安靜默禱、宣召、詩歌敬拜、讀經、證道、回應與祝福。</p>
          <div className="button-row">
            <a className="dark-button" href="/resources/worship-order-2026-07-26-v2.pdf" target="_blank">開啟程序表</a>
            <a className="text-button" href="/resources/worship-order-2026-07-26.docx" download>下載 Word</a>
          </div>
        </div>
        <iframe className="document-frame portrait" src="/resources/worship-order-2026-07-26-v2.pdf#view=FitH" title="主日崇拜程序表" />
      </section>

      <section className="form-band" id="attendance">
        <div className="form-intro">
          <p className="section-number">04 · 崇拜報到</p>
          <h2>很高興今天<br />與你一同敬拜</h2>
          <p>請簡單填寫資料，讓教會知道你已參與今天的網上崇拜。</p>
        </div>
        <form onSubmit={(e) => submitForm(e, "/api/attendance", setAttendanceState)}>
          <label>姓名<span>*</span><input name="name" required maxLength={60} autoComplete="name" /></label>
          <label>所屬群體
            <select name="group" defaultValue="">
              <option value="">請選擇（可不填）</option>
              <option>會友／恆常參與者</option>
              <option>兒童／青少年</option>
              <option>新朋友</option>
              <option>其他</option>
            </select>
          </label>
          <label>同行人數<input name="count" type="number" min="1" max="20" defaultValue="1" /></label>
          <button disabled={attendanceState === "sending"}>
            {attendanceState === "sending" ? "送出中…" : "完成崇拜報到"}
          </button>
          <Notice state={attendanceState} success="已完成報到，願主賜福你和家人！" />
        </form>
      </section>

      <section className="form-band prayer-band" id="prayer">
        <div className="form-intro">
          <p className="section-number">05 · 代禱同行</p>
          <h2>讓教會<br />與你一同禱告</h2>
          <p>你所提交的內容會交由教牧同工處理。若事情緊急，請直接聯絡教會。</p>
          <p className="privacy-note">🔒 個人資料及代禱內容只作教會牧養及代禱用途。</p>
        </div>
        <form onSubmit={(e) => submitForm(e, "/api/prayer", setPrayerState)}>
          <label>姓名（可不填）<input name="name" maxLength={60} autoComplete="name" /></label>
          <label>聯絡方法（可不填）<input name="contact" maxLength={100} placeholder="電話或電郵" /></label>
          <label>代禱事項<span>*</span><textarea name="request" required maxLength={2000} rows={6} /></label>
          <label>分享範圍
            <select name="privacy" defaultValue="pastoral">
              <option value="pastoral">只供教牧同工代禱</option>
              <option value="prayer-team">可交教會代禱團隊記念</option>
            </select>
          </label>
          <button disabled={prayerState === "sending"}>
            {prayerState === "sending" ? "送出中…" : "提交代禱事項"}
          </button>
          <Notice state={prayerState} success="代禱事項已送出，教會會為你記念。" />
        </form>
      </section>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark">恩</span><span><strong>基督教協基會恩景堂</strong><small>在基督裡彼此連結</small></span></div>
        <p>香港新界屯門仁愛堂街45號興泰大廈1樓B室<br />電話：2463 2390 · 電郵：vogcubc@yahoo.com.hk</p>
        <a href="#top">返回頁首 ↑</a>
      </footer>
    </main>
  );
}
