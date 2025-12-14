import React, { useMemo } from 'react';
import {
    Box,
    Heading,
    useColorModeValue,
} from '@chakra-ui/react';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    AreaChart,
    Area,
} from 'recharts';

interface SalesChartProps {
    timeRange: 'weekly' | 'monthly' | 'yearly';
}

const weeklyData = [
    { name: 'Mon', sales: 4000, expense: 2400 },
    { name: 'Tue', sales: 3000, expense: 1398 },
    { name: 'Wed', sales: 2000, expense: 9800 },
    { name: 'Thu', sales: 2780, expense: 3908 },
    { name: 'Fri', sales: 1890, expense: 4800 },
    { name: 'Sat', sales: 2390, expense: 3800 },
    { name: 'Sun', sales: 3490, expense: 4300 },
];

const monthlyData = Array.from({ length: 12 }, (_, i) => ({
    name: `Day ${i * 2 + 1}`,
    sales: Math.floor(Math.random() * 5000) + 1000,
    expense: Math.floor(Math.random() * 4000) + 500,
}));

const yearlyData = [
    { name: 'Jan', sales: 40000, expense: 24000 },
    { name: 'Feb', sales: 30000, expense: 13980 },
    { name: 'Mar', sales: 20000, expense: 98000 },
    { name: 'Apr', sales: 27800, expense: 39080 },
    { name: 'May', sales: 18900, expense: 48000 },
    { name: 'Jun', sales: 23900, expense: 38000 },
    { name: 'Jul', sales: 34900, expense: 43000 },
    { name: 'Aug', sales: 42000, expense: 32000 },
    { name: 'Sep', sales: 45000, expense: 30000 },
    { name: 'Oct', sales: 50000, expense: 35000 },
    { name: 'Nov', sales: 55000, expense: 40000 },
    { name: 'Dec', sales: 60000, expense: 45000 },
];

import { useTranslation } from 'react-i18next';

export const SalesChart = ({ timeRange }: SalesChartProps) => {
    const { t } = useTranslation();
    const bg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.100', 'gray.700');
    const axisColor = useColorModeValue('#718096', '#A0AEC0');
    const gridColor = useColorModeValue('#E2E8F0', '#2D3748');
    const tooltipBg = useColorModeValue('white', '#1A202C');
    const tooltipBorder = useColorModeValue('gray.200', 'gray.600');

    const data = useMemo(() => {
        if (timeRange === 'weekly') return weeklyData;
        if (timeRange === 'monthly') return monthlyData;
        return yearlyData;
    }, [timeRange]);

    return (
        <Box
            p={6}
            bg={bg}
            boxShadow={'sm'}
            rounded={'lg'}
            borderWidth="1px"
            borderColor={borderColor}
        >
            <Heading size="md" mb={6}>{t('dashboard.revenueAnalytics')}</Heading>
            <Box h="300px">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{
                            top: 5,
                            right: 30,
                            left: 20,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: axisColor }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: axisColor }} />
                        <Tooltip
                            contentStyle={{
                                borderRadius: '8px',
                                backgroundColor: tooltipBg,
                                borderColor: tooltipBorder,
                                color: axisColor
                            }}
                        />
                        <Legend verticalAlign="top" height={36} iconType="circle" />
                        <Area
                            type="monotone"
                            dataKey="sales"
                            name={t('dashboard.sales')}
                            stroke="#2196f3"
                            fill="#2196f3"
                            fillOpacity={0.1}
                            strokeWidth={2}
                            activeDot={{ r: 6 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="expense"
                            name={t('dashboard.expenses')}
                            stroke="#e53e3e"
                            fill="#e53e3e"
                            fillOpacity={0.1}
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </Box>
        </Box>
    );
};
