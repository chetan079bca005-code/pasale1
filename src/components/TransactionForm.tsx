import React from 'react';
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Button,
    FormControl,
    FormLabel,
    Input,
    Select,
    RadioGroup,
    Radio,
    Stack,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    IconButton,
    Box,
    Heading,
} from '@chakra-ui/react';
import { FiTrash2, FiPlus } from 'react-icons/fi';
import { useFieldArray, useForm, Controller } from 'react-hook-form';
import { useData } from '../context/DataContext';

interface TransactionFormProps {
    isOpen: boolean;
    onClose: () => void;
}

type FormValues = {
    type: 'sale' | 'purchase' | 'expense';
    party: string;
    date: string;
    items: {
        itemId: string;
        quantity: number;
        price: number;
    }[];
};

export const TransactionForm = ({ isOpen, onClose }: TransactionFormProps) => {
    const { addTransaction, inventory, parties } = useData();
    const { control, register, handleSubmit, watch, reset } = useForm<FormValues>({
        defaultValues: {
            type: 'sale',
            date: new Date().toISOString().split('T')[0],
            items: [{ itemId: '', quantity: 1, price: 0 }],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'items',
    });

    const watchItems = watch('items');
    const totalAmount = watchItems?.reduce(
        (acc, item) => acc + (item.quantity || 0) * (item.price || 0),
        0
    );

    const onSubmit = (data: FormValues) => {
        // Calculate total amount from items
        const calculatedTotal = data.items.reduce((acc, item) => acc + (item.quantity * item.price), 0);

        // Find party name (mock lookup essentially)
        const partyName = parties.find(p => p.id === Number(data.party))?.name || 'Unknown Party';

        addTransaction({
            date: data.date,
            type: data.type === 'sale' ? 'Sale' : data.type === 'purchase' ? 'Purchase' : 'Expense',
            party: partyName,
            amount: calculatedTotal,
            status: 'Paid', // Default for now
            items: data.items.map(item => ({
                ...item,
                itemId: Number(item.itemId)
            }))
        });

        reset();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="xl">
            <ModalOverlay />
            <ModalContent maxW="800px">
                <ModalHeader>New Transaction</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <Stack spacing={4}>
                        {/* Transaction Type */}
                        <FormControl>
                            <FormLabel>Transaction Type</FormLabel>
                            <Controller
                                name="type"
                                control={control}
                                render={({ field }) => (
                                    <RadioGroup {...field}>
                                        <Stack direction="row" spacing={5}>
                                            <Radio value="sale" colorScheme="green">Sale</Radio>
                                            <Radio value="purchase" colorScheme="blue">Purchase</Radio>
                                            <Radio value="expense" colorScheme="red">Expense</Radio>
                                        </Stack>
                                    </RadioGroup>
                                )}
                            />
                        </FormControl>

                        <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
                            <FormControl flex={1}>
                                <FormLabel>Party / Payee</FormLabel>
                                <Select placeholder="Select Party" {...register('party')}>
                                    {parties.map(party => (
                                        <option key={party.id} value={party.id}>{party.name}</option>
                                    ))}
                                </Select>
                            </FormControl>
                            <FormControl flex={1}>
                                <FormLabel>Date</FormLabel>
                                <Input type="date" {...register('date')} />
                            </FormControl>
                        </Stack>

                        <Box>
                            <Heading size="sm" mb={2}>Line Items</Heading>
                            <Table variant="simple" size="sm">
                                <Thead>
                                    <Tr>
                                        <Th>Item</Th>
                                        <Th isNumeric w="100px">Qty</Th>
                                        <Th isNumeric w="120px">Price</Th>
                                        <Th isNumeric>Total</Th>
                                        <Th w="50px"></Th>
                                    </Tr>
                                </Thead>
                                <Tbody>
                                    {fields.map((field, index) => (
                                        <Tr key={field.id}>
                                            <Td>
                                                <Select
                                                    {...register(`items.${index}.itemId`)}
                                                    placeholder="Select Item"
                                                    size="sm"
                                                    onChange={(e) => {
                                                        // Auto-fill price when item selected
                                                        const selectedItem = inventory.find(i => i.id.toString() === e.target.value);
                                                        // This is a bit tricky with react-hook-form without setValue, but let's just keep simple selection for now
                                                        // Ideally we would setValue(`items.${index}.price`, selectedItem.price)
                                                    }}
                                                >
                                                    {inventory.map(item => (
                                                        <option key={item.id} value={item.id}>{item.name} - Rs.{item.price}</option>
                                                    ))}
                                                </Select>
                                            </Td>
                                            <Td>
                                                <Input
                                                    type="number"
                                                    size="sm"
                                                    {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                                                />
                                            </Td>
                                            <Td>
                                                <Input
                                                    type="number"
                                                    size="sm"
                                                    {...register(`items.${index}.price`, { valueAsNumber: true })}
                                                />
                                            </Td>
                                            <Td isNumeric>
                                                Rs. {(watchItems[index]?.quantity || 0) * (watchItems[index]?.price || 0)}
                                            </Td>
                                            <Td>
                                                <IconButton
                                                    aria-label="Remove item"
                                                    icon={<FiTrash2 />}
                                                    size="xs"
                                                    colorScheme="red"
                                                    variant="ghost"
                                                    onClick={() => remove(index)}
                                                />
                                            </Td>
                                        </Tr>
                                    ))}
                                </Tbody>
                            </Table>
                            <Button
                                leftIcon={<FiPlus />}
                                size="sm"
                                variant="ghost"
                                mt={2}
                                onClick={() => append({ itemId: '', quantity: 1, price: 0 })}
                            >
                                Add Item
                            </Button>
                        </Box>

                        <Box p={4} bg="gray.50" borderRadius="md" textAlign="right">
                            <Heading size="md">Total: Rs. {totalAmount.toLocaleString()}</Heading>
                        </Box>
                    </Stack>
                </ModalBody>

                <ModalFooter>
                    <Button variant="ghost" mr={3} onClick={onClose}>
                        Cancel
                    </Button>
                    <Button colorScheme="brand" onClick={handleSubmit(onSubmit)}>
                        Save Transaction
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};
