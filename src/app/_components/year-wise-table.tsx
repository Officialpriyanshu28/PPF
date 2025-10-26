
import type { YearDetail } from './calculator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type YearWiseTableProps = {
  details: YearDetail[];
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

export function YearWiseTable({ details }: YearWiseTableProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Year-wise Projection</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative max-h-[500px] overflow-auto">
            <Table>
                <TableHeader className='sticky top-0 bg-card z-10'>
                    <TableRow>
                    <TableHead className="w-[100px]">Year</TableHead>
                    <TableHead>Opening Balance</TableHead>
                    <TableHead>Annual Deposit</TableHead>
                    <TableHead>Interest Earned</TableHead>
                    <TableHead className='text-right'>Closing Balance</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {details.map((row) => (
                    <TableRow key={row.year}>
                        <TableCell className="font-medium">{row.year}</TableCell>
                        <TableCell>{formatCurrency(row.openingBalance)}</TableCell>
                        <TableCell>{formatCurrency(row.deposited)}</TableCell>
                        <TableCell>{formatCurrency(row.interest)}</TableCell>
                        <TableCell className="text-right font-bold">{formatCurrency(row.closingBalance)}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}

    