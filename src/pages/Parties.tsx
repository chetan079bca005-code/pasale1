import React, { useState } from 'react';
import {
    Box,
    Heading,
    Flex,
    Text,
    Link,
    Button,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    FormControl,
    FormLabel,
    Input,
    Select,
    useDisclosure,
    useColorModeValue,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { DataTable, Column } from '../components/DataTable';
import { FiPlus } from 'react-icons/fi';
import { useSearch } from '../context/SearchContext';
import { useData, Party } from '../context/DataContext';
import { useForm } from 'react-hook-form';

export default function Parties() {
    const { searchTerm } = useSearch();
    const { parties, addParty } = useData();
    const { isOpen, onOpen, onClose } = useDisclosure();

    const filteredData = parties.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.phone.includes(searchTerm)
    );

    const columns: Column<Party>[] = [
        {
            header: 'Name',
            accessor: (row) => (
                <Link as={RouterLink} to={`/parties/${row.id}`} color="brand.600" fontWeight="bold">
                    {row.name}
                </Link>
            )
        },
        { header: 'Type', accessor: 'type' },
        { header: 'Phone', accessor: 'phone' },
        {
            header: 'Total Receivable',
            accessor: (row) => (
                <Text color="green.500" fontWeight="medium">
                    {row.receivable > 0 ? `Rs. ${row.receivable.toLocaleString()}` : '-'}
                </Text>
            ),
            isNumeric: true
        },
        {
            header: 'Total Payable',
            accessor: (row) => (
                <Text color="red.500" fontWeight="medium">
                    {row.payable > 0 ? `Rs. ${row.payable.toLocaleString()}` : '-'}
                </Text>
            ),
            isNumeric: true
        },
    ];

    // Party Form Logic
    const { register, handleSubmit, reset } = useForm<Omit<Party, 'id' | 'receivable' | 'payable'>>();
    const onSubmit = (data: Omit<Party, 'id' | 'receivable' | 'payable'>) => {
        addParty(data);
        reset();
        onClose();
    };

    const textColor = useColorModeValue('gray.700', 'white');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    return (
        <Box>
            <Flex justify="space-between" align="center" mb={6}>
                <Box>
                    <Heading size="lg" mb={2} color={textColor}>Parties</Heading>
                    <Text color={subTextColor}>Manage customers and suppliers</Text>
                </Box>
                <Button leftIcon={<FiPlus />} colorScheme="brand" onClick={onOpen}>
                    Add Party
                </Button>
            </Flex>
            <DataTable data={filteredData} columns={columns} />

            {/* Add Party Modal */}
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>Add New Party</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <FormControl mb={4} isRequired>
                            <FormLabel>Name</FormLabel>
                            <Input {...register('name')} placeholder="Company or Person Name" />
                        </FormControl>
                        <FormControl mb={4} isRequired>
                            <FormLabel>Type</FormLabel>
                            <Select {...register('type')}>
                                <option value="Customer">Customer</option>
                                <option value="Supplier">Supplier</option>
                            </Select>
                        </FormControl>
                        <FormControl mb={4} isRequired>
                            <FormLabel>Phone Number</FormLabel>
                            <Input {...register('phone')} />
                        </FormControl>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
                        <Button colorScheme="brand" onClick={handleSubmit(onSubmit)}>Save Party</Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    );
}
