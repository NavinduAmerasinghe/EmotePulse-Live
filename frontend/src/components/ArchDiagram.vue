<template>
  <section class="arch-wrap">
    <h2 class="arch-title">System Architecture</h2>
    <p class="arch-sub">Five containers on a single internal Docker network. Only Nginx (port 8080) and RabbitMQ UI (port 15672) are exposed to the host.</p>

    <div class="arch-diagram">
      <div class="arch-row">
        <div class="arch-node gen">
          <span class="node-icon">⚙</span>
          <strong>Generator</strong>
          <small>Publishes emote events every second</small>
        </div>
      </div>

      <div class="arch-arrow">↓ raw-emote-data (fanout exchange)</div>

      <div class="arch-row">
        <div class="arch-node mq">
          <span class="node-icon">🐇</span>
          <strong>RabbitMQ</strong>
          <small>AMQP message broker</small>
        </div>
      </div>

      <div class="arch-arrow-row">
        <div class="arch-arrow-branch">
          <span>↙ raw-emote-data queue</span>
        </div>
        <div class="arch-arrow-branch">
          <span>↘ aggregated-emote-data queue</span>
        </div>
      </div>

      <div class="arch-row arch-row-split">
        <div class="arch-node sb">
          <span class="node-icon">📊</span>
          <strong>Server B</strong>
          <small>Analytics: aggregates moments, serves REST /api/</small>
        </div>
        <div class="arch-node sa">
          <span class="node-icon">📡</span>
          <strong>Server A</strong>
          <small>Realtime: broadcasts via WebSocket /ws/</small>
        </div>
      </div>

      <div class="arch-arrow">↓ Both routed through Nginx reverse proxy</div>

      <div class="arch-row">
        <div class="arch-node nginx">
          <span class="node-icon">🔀</span>
          <strong>Nginx (Frontend)</strong>
          <small>/api/ → Server B &nbsp;|&nbsp; /ws/ → Server A &nbsp;|&nbsp; / → Vue SPA</small>
        </div>
      </div>

      <div class="arch-arrow">↕ HTTP / WebSocket (port 8080)</div>

      <div class="arch-row">
        <div class="arch-node browser">
          <span class="node-icon">🖥</span>
          <strong>Browser</strong>
          <small>Vue 3 dashboard — live moments, charts, settings</small>
        </div>
      </div>
    </div>

    <div class="arch-table-wrap">
      <h3 class="arch-sub-title">Exchange summary</h3>
      <table class="arch-table">
        <thead>
          <tr><th>Exchange</th><th>Type</th><th>Producer</th><th>Consumer(s)</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code>raw-emote-data</code></td>
            <td>fanout</td>
            <td>Generator</td>
            <td>Server B (analytics) · Server A (raw feed)</td>
          </tr>
          <tr>
            <td><code>aggregated-emote-data</code></td>
            <td>fanout</td>
            <td>Server B</td>
            <td>Server A (WebSocket broadcast)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.arch-wrap { padding: 1.5rem; }
.arch-title { font-size: 1.4rem; margin-bottom: 0.4rem; }
.arch-sub { font-size: 0.85rem; opacity: 0.65; margin-bottom: 1.6rem; }
.arch-sub-title { font-size: 1rem; margin: 1.4rem 0 0.6rem; }
.arch-diagram { display: flex; flex-direction: column; align-items: center; gap: 0; }
.arch-row { display: flex; justify-content: center; gap: 1.2rem; width: 100%; }
.arch-row-split { justify-content: center; gap: 2rem; }
.arch-node {
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 12px;
  padding: 0.8rem 1.2rem;
  min-width: 200px;
  max-width: 340px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 4px;
  background: rgba(255,255,255,0.04);
}
.arch-node strong { font-size: 0.95rem; }
.arch-node small { font-size: 0.75rem; opacity: 0.6; }
.node-icon { font-size: 1.2rem; }
.arch-arrow {
  font-size: 0.8rem;
  opacity: 0.55;
  padding: 0.5rem 0;
  text-align: center;
}
.arch-arrow-row {
  display: flex;
  justify-content: center;
  gap: 4rem;
  width: 100%;
  padding: 0.5rem 0;
}
.arch-arrow-branch { font-size: 0.75rem; opacity: 0.55; text-align: center; }
.gen { border-color: rgba(100,200,100,0.3); }
.mq { border-color: rgba(255,140,0,0.4); }
.sb { border-color: rgba(100,160,255,0.35); }
.sa { border-color: rgba(160,100,255,0.35); }
.nginx { border-color: rgba(0,200,200,0.35); }
.browser { border-color: rgba(255,255,255,0.2); }
.arch-table-wrap { width: 100%; margin-top: 1rem; overflow-x: auto; }
.arch-table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
.arch-table th, .arch-table td {
  border: 1px solid rgba(255,255,255,0.1);
  padding: 0.5rem 0.8rem;
  text-align: left;
}
.arch-table th { background: rgba(255,255,255,0.06); font-weight: 600; }
.arch-table td code { font-size: 0.78rem; }
</style>