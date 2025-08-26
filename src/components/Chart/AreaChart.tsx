import React from 'react';
import { Line } from 'react-chartjs-2';
import type { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import { useWindowSize } from 'react-use';

interface AreaChartProps {
  data: ChartData<'line', number[]>;
  options?: ChartOptions<'line'>;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  const defaultOptions: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: {
        position: isMobile ? 'bottom' : 'right',
      },
      tooltip: {
        enabled: true,
      },
    },
    maintainAspectRatio: false,
    scales: {
      x: {
        title: {
          display: true,
          text: 'Time',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Value',
        },
      },
    },
  };

  return (
    <div role="img" aria-label="Area chart">
      <Line data={data} options={{ ...defaultOptions, ...options }} />
    </div>
  );
};

export default AreaChart;
