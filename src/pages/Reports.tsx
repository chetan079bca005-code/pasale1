import React, { useState } from 'react';
import {
    Box,
    Heading,
    Text,
    SimpleGrid,
    useColorModeValue,
    Tabs,
    Flex,
    Button,
    TabList,
    TabPanels,
    Tab,
    TabPanel,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    Badge,
} from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { formatCurrency } from '../utils/currency';

export default function Reports() {
    const { t } = useTranslation();
    const bg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    const textColor = useColorModeValue('gray.700', 'white');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    // Mock Data for Balance Sheet
    const assets = [
        { name: "Cash in Hand", amount: 45000 },
        { name: "Bank Accounts", amount: 120000 },
        { name: "Accounts Receivable", amount: 85000 },
        { name: "Inventory Value", amount: 65000 },
        { name: "Furniture & Equipment", amount: 35000 },
    ];

    const liabilities = [
        { name: "Accounts Payable", amount: 42000 },
        { name: "Sales Tax Payable", amount: 15000 },
        { name: "Short Term Loans", amount: 25000 },
    ];

    const equity = [
        { name: "Owner's Equity", amount: 200000 },
        { name: "Retained Earnings", amount: 68000 },
    ];

    const totalAssets = assets.reduce((sum, item) => sum + item.amount, 0);
    const totalLiabilities = liabilities.reduce((sum, item) => sum + item.amount, 0);
    const totalEquity = equity.reduce((sum, item) => sum + item.amount, 0);

    return (
        <Box>
            <Box mb={8}>
                <Heading size="lg" mb={2} color={textColor}>{t('common.reports')}</Heading>
                <Text color={subTextColor}>Financial insights and performace overview</Text>
            </Box>

            <Box bg={bg} rounded="lg" shadow="sm" overflow="hidden">
                <Tabs colorScheme="brand" isLazy>
                    <TabList px={6} pt={4} borderBottomColor={borderColor}>
                        <Tab>Sales Report</Tab>
                        <Tab>Balance Sheet</Tab>
                        <Tab>Tax Summary</Tab>
                    </TabList>
                    <TabPanels>
                        {/* Sales Report (Placeholder for existing content if any, refactored here) */}
                        <TabPanel p={6}>
                            <Flex justify="space-between" align="center" mb={6}>
                                <Box>
                                    <Heading size="md" color={textColor} mb={1}>Sales Report</Heading>
                                    <Text fontSize="sm" color={subTextColor}>Recent sales transactions</Text>
                                </Box>
                                <Button size="sm" onClick={() => (window.location.href = '/transactions')}>
                                    View All Transactions
                                </Button>
                            </Flex>

                            <Box overflowX="auto">
                                <Table variant="simple" size="sm">
                                    <Thead bg={useColorModeValue('gray.50', 'gray.700')}>
                                        <Tr>
                                            <Th>Date</Th>
                                            <Th>Party / Customer</Th>
                                            <Th isNumeric>Amount</Th>
                                            <Th>Status</Th>
                                        </Tr>
                                    </Thead>
                                    <Tbody>
                                        <Tr>
                                            <Td>2024-03-10</Td>
                                            <Td>Walk-in Customer</Td>
                                            <Td isNumeric fontWeight="bold">{formatCurrency(4500)}</Td>
                                            <Td><Badge colorScheme="green">Paid</Badge></Td>
                                        </Tr>
                                        <Tr>
                                            <Td>2024-03-09</Td>
                                            <Td>Ram Store</Td>
                                            <Td isNumeric fontWeight="bold">{formatCurrency(12000)}</Td>
                                            <Td><Badge colorScheme="green">Paid</Badge></Td>
                                        </Tr>
                                        <Tr>
                                            <Td>2024-03-08</Td>
                                            <Td>Hari Suppliers</Td>
                                            <Td isNumeric fontWeight="bold">{formatCurrency(8500)}</Td>
                                            <Td><Badge colorScheme="green">Paid</Badge></Td>
                                        </Tr>
                                        <Tr>
                                            <Td>2024-03-08</Td>
                                            <Td>Sita Traders</Td>
                                            <Td isNumeric fontWeight="bold">{formatCurrency(3200)}</Td>
                                            <Td><Badge colorScheme="green">Paid</Badge></Td>
                                        </Tr>
                                    </Tbody>
                                </Table>
                            </Box>
                        </TabPanel>

                        {/* Balance Sheet */}
                        <TabPanel p={6}>
                            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
                                {/* Assets Side */}
                                <Box>
                                    <Heading size="md" mb={4} color="green.600">Assets</Heading>
                                    <Table variant="simple" size="sm">
                                        <Thead>
                                            <Tr><Th>Account</Th><Th isNumeric>Amount</Th></Tr>
                                        </Thead>
                                        <Tbody>
                                            {assets.map((item, i) => (
                                                <Tr key={i}>
                                                    <Td>{item.name}</Td>
                                                    <Td isNumeric fontWeight="medium">{formatCurrency(item.amount)}</Td>
                                                </Tr>
                                            ))}
                                            <Tr bg={useColorModeValue('green.50', 'whiteAlpha.100')}>
                                                <Td fontWeight="bold">Total Assets</Td>
                                                <Td isNumeric fontWeight="bold">{formatCurrency(totalAssets)}</Td>
                                            </Tr>
                                        </Tbody>
                                    </Table>
                                </Box>

                                {/* Liabilities & Equity Side */}
                                <Box>
                                    <Heading size="md" mb={4} color="red.600">Liabilities & Equity</Heading>

                                    <Text fontSize="sm" fontWeight="bold" color="gray.500" mb={2}>Liabilities</Text>
                                    <Table variant="simple" size="sm" mb={6}>
                                        <Tbody>
                                            {liabilities.map((item, i) => (
                                                <Tr key={i}>
                                                    <Td>{item.name}</Td>
                                                    <Td isNumeric fontWeight="medium">{formatCurrency(item.amount)}</Td>
                                                </Tr>
                                            ))}
                                            <Tr>
                                                <Td fontWeight="bold">Total Liabilities</Td>
                                                <Td isNumeric fontWeight="bold">{formatCurrency(totalLiabilities)}</Td>
                                            </Tr>
                                        </Tbody>
                                    </Table>

                                    <Text fontSize="sm" fontWeight="bold" color="gray.500" mb={2}>Equity</Text>
                                    <Table variant="simple" size="sm">
                                        <Tbody>
                                            {equity.map((item, i) => (
                                                <Tr key={i}>
                                                    <Td>{item.name}</Td>
                                                    <Td isNumeric fontWeight="medium">{formatCurrency(item.amount)}</Td>
                                                </Tr>
                                            ))}
                                            <Tr>
                                                <Td fontWeight="bold">Total Equity</Td>
                                                <Td isNumeric fontWeight="bold">{formatCurrency(totalEquity)}</Td>
                                            </Tr>
                                            <Tr bg={useColorModeValue('red.50', 'whiteAlpha.100')}>
                                                <Td fontWeight="bold">Total Liab. & Equity</Td>
                                                <Td isNumeric fontWeight="bold">{formatCurrency(totalLiabilities + totalEquity)}</Td>
                                            </Tr>
                                        </Tbody>
                                    </Table>
                                </Box>
                            </SimpleGrid>
                        </TabPanel>

                        {/* Tax Summary */}
                        <TabPanel p={6}>
                            <Heading size="md" mb={4}>Tax Summary (VAT)</Heading>
                            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
                                <Box p={4} bg="gray.50" rounded="md" border="1px" borderColor="gray.200">
                                    <Text fontSize="sm" color="gray.500">Total Tax Collected</Text>
                                    <Heading size="lg" color="green.500">{formatCurrency(15400)}</Heading>
                                </Box>
                                <Box p={4} bg="gray.50" rounded="md" border="1px" borderColor="gray.200">
                                    <Text fontSize="sm" color="gray.500">Tax Payable</Text>
                                    <Heading size="lg" color="red.500">{formatCurrency(12000)}</Heading>
                                </Box>
                            </SimpleGrid>
                        </TabPanel>
                    </TabPanels>
                </Tabs>
            </Box>
        </Box>
    );
}
