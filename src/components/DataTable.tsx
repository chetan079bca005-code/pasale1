import React from 'react';
import {
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableCaption,
    TableContainer,
    Box,
    useColorModeValue,
} from '@chakra-ui/react';

export interface Column<T> {
    header: string;
    accessor: keyof T | ((row: T) => React.ReactNode);
    isNumeric?: boolean;
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    caption?: string;
}

export function DataTable<T>({ data, columns, caption }: DataTableProps<T>) {
    const bg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.100', 'gray.700');
    const headerBg = useColorModeValue('gray.50', 'gray.700');
    const hoverBg = useColorModeValue('gray.50', 'whiteAlpha.50');

    return (
        <TableContainer bg={bg} rounded="lg" shadow="sm" border="1px" borderColor={borderColor}>
            <Table variant="simple">
                {caption && <TableCaption>{caption}</TableCaption>}
                <Thead bg={headerBg}>
                    <Tr>
                        {columns.map((col, index) => (
                            <Th key={index} isNumeric={col.isNumeric} color={useColorModeValue('gray.600', 'gray.400')}>
                                {col.header}
                            </Th>
                        ))}
                    </Tr>
                </Thead>
                <Tbody>
                    {data.map((row, rowIndex) => (
                        <Tr key={rowIndex} _hover={{ bg: hoverBg }}>
                            {columns.map((col, colIndex) => (
                                <Td key={colIndex} isNumeric={col.isNumeric} color={useColorModeValue('gray.800', 'gray.200')}>
                                    {typeof col.accessor === 'function'
                                        ? col.accessor(row)
                                        : (row as any)[col.accessor]}
                                </Td>
                            ))}
                        </Tr>
                    ))}
                </Tbody>
            </Table>
        </TableContainer>
    );
}
