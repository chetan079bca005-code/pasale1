import React, { useState } from 'react';
import {
    Box,
    SimpleGrid,
    GridItem,
    Heading,
    Text,
    ButtonGroup,
    Button,
    useColorModeValue,
    Flex,
} from '@chakra-ui/react';
import {
    FiDollarSign,
    FiShoppingBag,
    FiCreditCard,
    FiActivity,
    FiPieChart,
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { SummaryCard } from '../components/SummaryCard';
import { SalesChart } from '../components/SalesChart';
import { LowStockAlert } from '../components/LowStockAlert';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/currency';
import { useTranslation } from 'react-i18next';

export default function Dashboard() {
    const { t } = useTranslation();
    const { transactions, parties } = useData();
    const navigate = useNavigate();
    const [timeRange, setTimeRange] = useState<'weekly' | 'monthly' | 'yearly'>('monthly');

    // Calculate stats
    const totalSales = transactions
        .filter(t => t.type === 'Sale')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
        .filter(t => t.type === 'Expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalReceivable = parties.reduce((sum, p) => sum + p.receivable, 0);
    const totalPayable = parties.reduce((sum, p) => sum + p.payable, 0);

    const cashInHand = totalSales - totalExpenses;
    const netBalance = cashInHand + totalReceivable - totalPayable;

    const handleCardClick = (path: string) => {
        navigate(path);
    };

    return (
        <Box w="full">
            <Flex justify="space-between" align="center" mb={6} direction={{ base: 'column', md: 'row' }} gap={4}>
                <Box>
                    <Heading size="lg" mb={1} color={useColorModeValue('gray.700', 'white')}>{t('dashboard.title')}</Heading>
                    <Text color={useColorModeValue('gray.500', 'gray.400')}>{t('dashboard.subtitle')}</Text>
                </Box>
                <ButtonGroup size="sm" isAttached variant="outline">
                    <Button
                        onClick={() => setTimeRange('weekly')}
                        isActive={timeRange === 'weekly'}
                        _active={{ bg: 'brand.500', color: 'white' }}
                    >
                        {t('common.weekly')}
                    </Button>
                    <Button
                        onClick={() => setTimeRange('monthly')}
                        isActive={timeRange === 'monthly'}
                        _active={{ bg: 'brand.500', color: 'white' }}
                    >
                        {t('common.monthly')}
                    </Button>
                    <Button
                        onClick={() => setTimeRange('yearly')}
                        isActive={timeRange === 'yearly'}
                        _active={{ bg: 'brand.500', color: 'white' }}
                    >
                        {t('common.yearly')}
                    </Button>
                </ButtonGroup>
            </Flex>

            <SimpleGrid columns={{ base: 1, md: 2, lg: 5 }} spacing={4} mb={8} w="full">
                <Box onClick={() => handleCardClick('/transactions')} cursor="pointer" transition="transform 0.2s" _hover={{ transform: 'translateY(-2px)' }}>
                    <SummaryCard
                        title={t('dashboard.totalSales')}
                        amount={formatCurrency(totalSales)}
                        percentage={12.5}
                        icon={FiDollarSign}
                        color="green.500"
                    />
                </Box>
                <Box onClick={() => handleCardClick('/parties')} cursor="pointer" transition="transform 0.2s" _hover={{ transform: 'translateY(-2px)' }}>
                    <SummaryCard
                        title={t('dashboard.totalReceivable')}
                        amount={formatCurrency(totalReceivable)}
                        percentage={-2.4}
                        icon={FiActivity}
                        color="blue.500"
                    />
                </Box>
                <Box onClick={() => handleCardClick('/parties')} cursor="pointer" transition="transform 0.2s" _hover={{ transform: 'translateY(-2px)' }}>
                    <SummaryCard
                        title={t('dashboard.totalPayable')}
                        amount={formatCurrency(totalPayable)}
                        percentage={5.1}
                        icon={FiCreditCard}
                        color="red.500"
                    />
                </Box>
                <Box onClick={() => handleCardClick('/reports')} cursor="pointer" transition="transform 0.2s" _hover={{ transform: 'translateY(-2px)' }}>
                    <SummaryCard
                        title={t('dashboard.cashInHand')}
                        amount={formatCurrency(cashInHand)}
                        percentage={0}
                        icon={FiShoppingBag}
                        color="purple.500"
                    />
                </Box>
                <Box onClick={() => handleCardClick('/reports')} cursor="pointer" transition="transform 0.2s" _hover={{ transform: 'translateY(-2px)' }}>
                    <SummaryCard
                        title={t('dashboard.netBalance')}
                        amount={formatCurrency(netBalance)}
                        percentage={1.2}
                        icon={FiPieChart}
                        color="orange.500"
                    />
                </Box>
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={8} w="full">
                <GridItem colSpan={{ base: 1, lg: 2 }}>
                    <SalesChart timeRange={timeRange} />
                </GridItem>
                <GridItem colSpan={{ base: 1, lg: 1 }}>
                    <LowStockAlert />
                </GridItem>
            </SimpleGrid>
        </Box>
    );
}
