<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import { Chart } from "chart.js/auto";

const props = defineProps({
  points: {
    type: Array,
    default: () => [],
  },
});

const canvasRef = ref(null);
let chartInstance = null;

function upsertChart() {
  if (!canvasRef.value) return;

  const labels = props.points.map((p) => p.label);
  const data = props.points.map((p) => p.value);

  if (!chartInstance) {
    chartInstance = new Chart(canvasRef.value, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Emote Frequency",
            data,
            borderColor: "rgba(94, 233, 255, 1)",
            backgroundColor: "rgba(94, 233, 255, 0.15)",
            borderWidth: 2,
            pointRadius: 2,
            pointHoverRadius: 4,
            fill: true,
            tension: 0.38,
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
            ticks: { color: "rgba(222, 234, 255, 0.7)", maxTicksLimit: 6 },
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
  () => props.points,
  () => upsertChart(),
  { deep: true },
);
</script>

<template>
  <section class="chart-card glass-panel">
    <header>Emote Frequency Over Time</header>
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
