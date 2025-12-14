import React from 'react';
import {
    Box,
    Flex,
    Heading,
    Button,
    Badge,
    Text,
    useDisclosure,
    useColorModeValue,
} from '@chakra-ui/react';
import { FiPlus, FiPackage } from 'react-icons/fi';
import { DataTable, Column } from '../components/DataTable';
import { useSearch } from '../context/SearchContext';
import { useData, InventoryItem } from '../context/DataContext';
import { ItemForm } from '../components/ItemForm';
import { formatCurrency } from '../utils/currency';
import { useTranslation } from 'react-i18next';

export default function Inventory() {
    const { t } = useTranslation();
    const { searchTerm } = useSearch();
    const { inventory } = useData();
    const { isOpen, onOpen, onClose } = useDisclosure();

    const filteredData = inventory.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const columns: Column<InventoryItem>[] = [
        {
            header: '',
            accessor: (row) => (
                <Box w="40px" h="40px" rounded="md" overflow="hidden" bg="gray.100">
                    {row.image ? (
                        <img src={row.image} alt={row.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        <Box w="100%" h="100%" display="flex" alignItems="center" justifyContent="center" color="gray.400">
                            <FiPackage />
                        </Box>
                    )}
                </Box>
            ),
        },
        { header: t('inventory.itemName'), accessor: 'name' },
        { header: t('inventory.sku'), accessor: 'sku' },
        { header: t('inventory.category'), accessor: 'category' },
        {
            header: t('inventory.stock'),
            accessor: (row) => (
                <Badge colorScheme={row.stock === 0 ? 'red' : row.stock < 5 ? 'orange' : 'green'}>
                    {row.stock} Units
                </Badge>
            )
        },
        {
            header: t('inventory.price'),
            accessor: (row) => formatCurrency(row.price),
            isNumeric: true
        },
        { header: t('inventory.lastUpdated'), accessor: 'lastUpdated' },
    ];

    const textColor = useColorModeValue('gray.700', 'white');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    return (
        <Box>
            <Flex justify="space-between" align="center" mb={6}>
                <Box>
                    <Heading size="lg" mb={2} color={textColor}>{t('inventory.title')}</Heading>
                    <Text color={subTextColor}>{t('inventory.subtitle')}</Text>
                </Box>
                <Button leftIcon={<FiPlus />} colorScheme="brand" onClick={onOpen}>
                    {t('inventory.addItem')}
                </Button>
            </Flex>

            <DataTable data={filteredData} columns={columns} />
            <ItemForm isOpen={isOpen} onClose={onClose} />
        </Box>
    );
}
