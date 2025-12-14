import React from 'react';
import {
    Box,
    Heading,
    Flex,
    Text,
    Badge,
    SimpleGrid,
    Button,
    VStack,
} from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { DataTable, Column } from '../components/DataTable';
import { FiDownload } from 'react-icons/fi';

export default function PartyDetail() {
    const { id } = useParams();

    // Mock data fetching based on ID
    const party = {
        id: id,
        name: 'Ram Enterprises',
        type: 'Customer',
        phone: '9841234567',
        address: 'Kathmandu, Nepal',
        email: 'ram@example.com'
    };

    const ledgerData = [
        { date: '2023-10-25', description: 'Sales Invoice #1023', debit: 15000, credit: 0, balance: 15000 },
        { date: '2023-10-20', description: 'Payment Received', debit: 0, credit: 10000, balance: 5000 },
        { date: '2023-10-15', description: 'Sales Invoice #1005', debit: 5000, credit: 0, balance: 10000 },
    ];

    const columns: Column<typeof ledgerData[0]>[] = [
        { header: 'Date', accessor: 'date' },
        { header: 'Description', accessor: 'description' },
        { header: 'Debit (Dr)', accessor: (row) => row.debit ? `Rs. ${row.debit}` : '-', isNumeric: true },
        { header: 'Credit (Cr)', accessor: (row) => row.credit ? `Rs. ${row.credit}` : '-', isNumeric: true },
        { header: 'Balance', accessor: (row) => `Rs. ${row.balance}`, isNumeric: true },
    ];

    return (
        <Box>
            <Flex justify="space-between" align="start" mb={8}>
                <Box>
                    <Flex align="center" mb={2}>
                        <Heading size="lg" mr={3} color="gray.700">{party.name}</Heading>
                        <Badge colorScheme="green">{party.type}</Badge>
                    </Flex>
                    <Text color="gray.500">{party.address} | {party.phone}</Text>
                </Box>
                <Button leftIcon={<FiDownload />} variant="outline">Statement</Button>
            </Flex>

            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={8}>
                <Box p={4} bg="white" shadow="sm" rounded="lg" borderLeft="4px solid" borderColor="green.500">
                    <Text color="gray.500" fontSize="sm">Total Receivable</Text>
                    <Heading size="md" color="green.500">Rs. 5,000</Heading>
                </Box>
            </SimpleGrid>

            <Heading size="md" mb={4} color="gray.700">Transaction Ledger</Heading>
            <DataTable data={ledgerData} columns={columns} />
        </Box>
    );
}
