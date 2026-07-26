"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

type Report = {
  summary: { registrations: number; people: number; prayerCount: number };
  registrations: Array<{
    id: number; name: string; groupName: string; attendeeCount: number; createdAt: string;
  }>;
  prayers: Array<{
    id: number; name: string; contact: string; request: string; privacy: string; createdAt: string;
  }>;
};

export default function AdminPage() {
  const [key, setKey] = useState("");
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadReport(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin", { headers: { "x-admin-key": key } });
      const body = await response.json() as Report & { error?: string };
      if (!response.ok) throw new Error(body.error || "未能讀取");
      setReport(body);
    } catch (err) {
      setReport(null);
      setError(err instanceof Error ? err.message : "未能讀取");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <Link className="brand" href="/">
          <span className="brand-mark">恩</span>
          <span><strong>恩景堂網上崇拜</strong><small>內部統計</small></span>
        </Link>
        <Link href="/">返回崇拜頁</Link>
      </header>
      <section className="admin-content">
        <div className="admin-title">
          <p className="section-number">教牧同工專用</p>
          <h1>崇拜參與及代禱統計</h1>
        </div>
        {!report && (
          <form className="admin-login" onSubmit={loadReport}>
            <label>管理密碼
              <input type="password" value={key} onChange={(e) => setKey(e.target.value)} required />
            </label>
            <button disabled={loading}>{loading ? "讀取中…" : "查看統計"}</button>
            {error && <p className="form-notice error">{error}</p>}
          </form>
        )}
        {report && (
          <>
            <div className="stat-grid">
              <article><strong>{report.summary.people}</strong><span>參與崇拜人數</span></article>
              <article><strong>{report.summary.registrations}</strong><span>報到紀錄</span></article>
              <article><strong>{report.summary.prayerCount}</strong><span>代禱事項</span></article>
            </div>
            <div className="admin-actions">
              <button onClick={() => { setReport(null); setKey(""); }}>鎖定統計頁</button>
              <button onClick={() => window.print()}>列印／儲存 PDF</button>
            </div>
            <section className="admin-card">
              <h2>崇拜報到名單</h2>
              {report.registrations.length === 0 ? <p>暫未有人報到。</p> : (
                <div className="table-wrap"><table>
                  <thead><tr><th>姓名</th><th>群體</th><th>人數</th><th>報到時間</th></tr></thead>
                  <tbody>{report.registrations.map((row) => (
                    <tr key={row.id}><td>{row.name}</td><td>{row.groupName || "—"}</td><td>{row.attendeeCount}</td><td>{row.createdAt}</td></tr>
                  ))}</tbody>
                </table></div>
              )}
            </section>
            <section className="admin-card">
              <h2>代禱事項</h2>
              {report.prayers.length === 0 ? <p>暫未收到代禱事項。</p> : report.prayers.map((item) => (
                <article className="prayer-item" key={item.id}>
                  <div><strong>{item.name || "匿名"}</strong><span>{item.createdAt}</span></div>
                  <p>{item.request}</p>
                  <small>{item.contact || "沒有留下聯絡方法"} · {item.privacy === "prayer-team" ? "可交代禱團隊" : "只供教牧同工"}</small>
                </article>
              ))}
            </section>
          </>
        )}
      </section>
    </main>
  );
}
