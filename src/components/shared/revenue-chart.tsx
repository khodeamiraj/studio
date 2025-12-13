'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

const chartData = [
  { month: 'فروردین', revenue: 18600000 },
  { month: 'اردیبهشت', revenue: 30500000 },
  { month: 'خرداد', revenue: 23700000 },
  { month: 'تیر', revenue: 7300000 },
  { month: 'مرداد', revenue: 20900000 },
  { month: 'شهریور', revenue: 21400000 },
];

const chartConfig = {
  revenue: {
    label: 'درآمد',
    color: 'hsl(var(--accent))',
  },
};

export function RevenueChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <YAxis tickFormatter={(value) => `${Number(value) / 1000000}م`} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
