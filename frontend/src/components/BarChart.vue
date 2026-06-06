<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import { Chart } from "chart.js/auto";

const props = defineProps({
  bars: {
    type: Array,
    default: () => [],
  },
});

const canvasRef = ref(null);
let chartInstance = null;

function upsertChart() {
  if (!canvasRef.value) return;

  const labels = props.bars.map((b) => b.emote);
  const data = props.bars.map((b) => b.value);

  if (!chartInstance) {
    chartInstance = new Chart(canvasRef.value, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Top Emotes",
            data,
            borderRadius: 10,
            borderSkipped: false,
            backgroundColor: [
              "rgba(151, 66, 255, 0.9)",
              "rgba(63, 182, 255, 0.9)",
              "rgba(106, 122, 255, 0.9)",
              "rgba(94, 214, 196, 0.9)",
              "rgba(240, 173, 85, 0.9)",
            ],
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 350,
        },
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            ticks: { color: "rgba(222, 234, 255, 0.7)" },
            grid: { color: "rgba(255, 255, 255, 0.06)" },
          },
          y: {
            beginAtZero: true,
            ticks: { color: "rgba(222, 234, 255, 0.7)", precision: 0 },
            grid: { color: "rgba(255, 255, 255, 0.06)" },
          },
        },
      },
    });
    return;
  }

  chartInstance.data.labels = labels;
  chartInstance.data.datasets[0].data = data;
  chartInstance.update();
}

onMounted(upsertChart);
onBeforeUnmount(() => chartInstance?.destroy());

watch(
  () => props.bars,
  () => upsertChart(),
  { deep: true },
);
</script>

<template>
  <section class="chart-card glass-panel">
    <header>Top Emotes</header>
    <div class="chart-wrap">
      <canvas ref="canvasRef"></canvas>
    </div>
  </section>
</template>

<style scoped>
.chart-card {
  padding: 0.95rem;
}

header {
  color: var(--text-dim);
  font-size: 0.82rem;
  font-weight: 700;
  margin-bottom: 0.6rem;
}

.chart-wrap {
  height: 230px;
}
</style>
