import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { DollarSign, Percent, Calendar, Calculator } from "lucide-react";

export default function LoanCalculator() {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(5.5);
  const [years, setYears] = useState(5);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [schedule, setSchedule] = useState<any[]>([]);

  useEffect(() => {
    calculateLoan();
  }, [amount, rate, years]);

  const calculateLoan = () => {
    const principal = amount;
    const monthlyRate = rate / 100 / 12;
    const numberOfPayments = years * 12;

    let monthly = 0;
    if (rate === 0) {
      monthly = principal / numberOfPayments;
    } else {
      monthly =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    const total = monthly * numberOfPayments;
    const interest = total - principal;

    setMonthlyPayment(monthly);
    setTotalPayment(total);
    setTotalInterest(interest);

    // Generate Amortization Schedule
    let balance = principal;
    const newSchedule = [];
    for (let i = 1; i <= numberOfPayments; i++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = monthly - interestPayment;
      balance -= principalPayment;
      
      if (i <= 12 || i % 12 === 0 || i === numberOfPayments) { // Show first year + yearly summary to keep list manageable
         newSchedule.push({
          month: i,
          payment: monthly,
          principal: principalPayment,
          interest: interestPayment,
          balance: Math.max(0, balance),
        });
      }
    }
    setSchedule(newSchedule);
  };

  const chartData = [
    { name: "本金", value: amount },
    { name: "利息", value: totalInterest },
  ];

  const COLORS = ["var(--color-secondary)", "var(--color-primary)"];

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-white">贷款计算器</h1>
        <p className="text-muted-foreground">估算您的月供和总利息支出。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <Card className="glass-panel border-white/10 lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="size-5 text-primary" />
              贷款详情
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            <div className="space-y-3">
              <Label className="text-base">贷款金额 ($)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="pl-9 bg-white/5 border-white/10 text-lg"
                />
              </div>
              <Slider
                value={[amount]}
                min={1000}
                max={1000000}
                step={1000}
                onValueChange={(val) => setAmount(val[0])}
                className="py-2"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-base">年利率 (%)</Label>
              <div className="relative">
                <Percent className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  step="0.1"
                  className="pl-9 bg-white/5 border-white/10 text-lg"
                />
              </div>
              <Slider
                value={[rate]}
                min={0.1}
                max={20}
                step={0.1}
                onValueChange={(val) => setRate(val[0])}
                className="py-2"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-base">贷款期限 (年)</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <Input
                  type="number"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="pl-9 bg-white/5 border-white/10 text-lg"
                />
              </div>
              <Slider
                value={[years]}
                min={1}
                max={30}
                step={1}
                onValueChange={(val) => setYears(val[0])}
                className="py-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="glass-panel border-white/10 bg-primary/10">
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground mb-1">每月还款</p>
                <p className="text-3xl font-bold text-primary">
                  ${monthlyPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/10">
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground mb-1">总利息</p>
                <p className="text-2xl font-bold text-white">
                  ${totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>
            <Card className="glass-panel border-white/10">
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground mb-1">还款总额</p>
                <p className="text-2xl font-bold text-white">
                  ${totalPayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Chart & Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-panel border-white/10">
              <CardHeader>
                <CardTitle>费用构成</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(20, 20, 30, 0.9)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="glass-panel border-white/10 flex flex-col">
              <CardHeader>
                <CardTitle>还款计划预览</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-auto max-h-[300px] pr-2">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-white/5">
                      <TableHead className="text-muted-foreground">期数</TableHead>
                      <TableHead className="text-right text-muted-foreground">本金</TableHead>
                      <TableHead className="text-right text-muted-foreground">利息</TableHead>
                      <TableHead className="text-right text-muted-foreground">剩余本金</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schedule.map((row) => (
                      <TableRow key={row.month} className="border-white/10 hover:bg-white/5">
                        <TableCell>{row.month}</TableCell>
                        <TableCell className="text-right">${row.principal.toFixed(2)}</TableCell>
                        <TableCell className="text-right">${row.interest.toFixed(2)}</TableCell>
                        <TableCell className="text-right">${row.balance.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
