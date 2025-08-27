"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { bugs, products, modules } from "@/lib/data";

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export default function AnalyticsDashboard() {
  const bugsByStatus = bugs.reduce((acc, bug) => {
    acc[bug.status] = (acc[bug.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const statusData = Object.entries(bugsByStatus).map(([name, value]) => ({
    name,
    value,
    fill:
      name === "New"
        ? "hsl(var(--chart-2))"
        : name === "Verified"
        ? "hsl(var(--chart-1))"
        : name === "In Progress"
        ? "hsl(var(--chart-4))"
        : "hsl(var(--chart-5))",
  }));

  const bugsByProduct = products.map((product) => ({
    name: product.name,
    count: bugs.filter((bug) => bug.productId === product.id).length,
  }));
  
  const bugsByModule = modules.map((module) => ({
    name: module.name,
    count: bugs.filter((bug) => bug.moduleId === module.id).length,
  }));

  return (
    <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
      <Card className="xl:col-span-1">
        <CardHeader>
          <CardTitle>Bugs by Status</CardTitle>
          <CardDescription>Distribution of all logged bugs by their current status.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="mx-auto aspect-square h-[250px]">
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                strokeWidth={5}
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartLegend
                content={<ChartLegendContent nameKey="name" />}
                className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
              />
            </PieChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="xl:col-span-2">
        <CardHeader>
          <CardTitle>Bugs per Product</CardTitle>
          <CardDescription>Total number of bugs logged for each product.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{}} className="h-[250px] w-full">
            <BarChart accessibilityLayer data={bugsByProduct}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="name"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    nameKey="count"
                    labelKey="name"
                    hideIndicator
                  />
                }
              />
              <Bar dataKey="count" radius={8}>
                 {bugsByProduct.map((product, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="lg:col-span-2 xl:col-span-3">
        <CardHeader>
          <CardTitle>Bugs per Module</CardTitle>
           <CardDescription>Breakdown of bugs across different modules.</CardDescription>
        </CardHeader>
        <CardContent>
           <ChartContainer config={{}} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={bugsByModule} layout="vertical">
              <CartesianGrid horizontal={false} />
              <XAxis type="number" dataKey="count" />
              <XAxis
                type="category"
                dataKey="name"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
               <ChartTooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    nameKey="count"
                    labelKey="name"
                    hideIndicator
                  />
                }
              />
              <Bar dataKey="count" layout="vertical" radius={5}>
                 {bugsByModule.map((module, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
