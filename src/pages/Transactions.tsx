import React, { useState } from 'react';
import {
    Box,
    Heading,
    Flex,
    Select,
    Input,
    Button,
    Badge,
    HStack,
    Text,
    useColorModeValue,
} from '@chakra-ui/react';
import { DataTable, Column } from '../components/DataTable';
import { useSearch } from '../context/SearchContext';
import { useData, Transaction } from '../context/DataContext';
import { formatCurrency } from '../utils/currency';
import { useTranslation } from 'react-i18next';

export default function Transactions() {
    const { t } = useTranslation();
    const [filterType, setFilterType] = useState('');
    const [dateRange, setDateRange] = useState('');
    const { searchTerm } = useSearch();
    const { transactions } = useData();

    const bg = useColorModeValue('white', 'gray.800');
    const headingColor = useColorModeValue('gray.700', 'white');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    const filteredData = transactions.filter(item => {
        const matchesSearch = item.party.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType ? item.type === filterType : true;
        const matchesDate = dateRange ? item.date === dateRange : true;
        return matchesSearch && matchesType && matchesDate;
    });

    const columns: Column<Transaction>[] = [
        { header: t('transactions.date'), accessor: 'date' },
        {
            header: t('transactions.type'),
            accessor: (row) => (
                <Badge
                    colorScheme={
                        row.type === 'Sale' ? 'green' :
                            row.type === 'Purchase' ? 'blue' : 'red'
                    }
                >
                    {row.type}
                </Badge>
            )
        },
        { header: t('transactions.party'), accessor: 'party' },
        {
            header: t('transactions.amount'),
            accessor: (row) => formatCurrency(row.amount),
            isNumeric: true
        },
        {
            header: t('transactions.status'),
            accessor: (row) => (
                <Badge variant="outline" colorScheme={row.status === 'Paid' ? 'green' : 'orange'}>
                    {row.status}
                </Badge>
            )
        },
    ];

    return (
        <Box>
            <Flex justify="space-between" align="center" mb={6}>
                <Box>
                    <Heading size="lg" mb={2} color={headingColor}>{t('transactions.title')}</Heading>
                    <Text color={subTextColor}>{t('transactions.subtitle')}</Text>
                </Box>
            </Flex>

            <Box bg={bg} p={4} rounded="lg" shadow="sm" mb={6} border="1px" borderColor={borderColor}>
                <HStack spacing={4}>
                    <Box flex={1}>
                        <Text fontSize="sm" mb={1} fontWeight="medium" color={headingColor}>{t('transactions.filterType')}</Text>
                        <Select placeholder="All Types" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                            <option value="Sale">Sale</option>
                            <option value="Purchase">Purchase</option>
                            <option value="Expense">Expense</option>
                        </Select>
                    </Box>
                    <Box flex={1}>
                        <Text fontSize="sm" mb={1} fontWeight="medium" color={headingColor}>{t('transactions.dateRange')}</Text>
                        <Input type="date" value={dateRange} onChange={(e) => setDateRange(e.target.value)} />
                    </Box>
                    <Box pt={6}>
                        <Button colorScheme="gray" onClick={() => { setFilterType(''); setDateRange(''); }}>{t('transactions.clearFilters')}</Button>
                    </Box>
                </HStack>
            </Box>

            <DataTable data={filteredData} columns={columns} />
        </Box>
    );
}
