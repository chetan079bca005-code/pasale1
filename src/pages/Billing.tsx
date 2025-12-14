import React, { useState, useRef } from 'react';
import {
    Box,
    Flex,
    Heading,
    Button,
    FormControl,
    FormLabel,
    Input,
    Select,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    IconButton,
    Text,
    VStack,
    HStack,
    Divider,
    useColorModeValue,
    useToast,
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
} from '@chakra-ui/react';
import { FiPlus, FiTrash2, FiPrinter, FiSave } from 'react-icons/fi';
import { useData, InventoryItem } from '../context/DataContext';
import { formatCurrency } from '../utils/currency';

interface InvoiceItem {
    id: number;
    itemId: number;
    name: string;
    quantity: number;
    price: number;
    total: number;
}

export default function Billing() {
    const { parties, inventory, addTransaction } = useData();
    const [selectedParty, setSelectedParty] = useState('');
    const [selectedProduct, setSelectedProduct] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([]);
    const [discount, setDiscount] = useState(0);
    const [taxRate, setTaxRate] = useState(13); // Default 13% VAT
    const componentRef = useRef<any>(null);
    const toast = useToast();

    const bg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    const handleAddItem = () => {
        if (!selectedProduct) return;

        const product = inventory.find(p => p.id === Number(selectedProduct));
        if (!product) return;

        // Check stock
        if (product.stock < quantity) {
            toast({
                title: "Insufficient Stock",
                description: `Only ${product.stock} units available.`,
                status: "error",
            });
            return;
        }

        const newItem: InvoiceItem = {
            id: Date.now(),
            itemId: product.id,
            name: product.name,
            quantity: quantity,
            price: product.price,
            total: product.price * quantity,
        };

        setInvoiceItems([...invoiceItems, newItem]);
        setSelectedProduct('');
        setQuantity(1);
    };

    const handleRemoveItem = (id: number) => {
        setInvoiceItems(invoiceItems.filter(item => item.id !== id));
    };

    // Calculations
    const subTotal = invoiceItems.reduce((sum, item) => sum + item.total, 0);
    const taxAmount = (subTotal - discount) * (taxRate / 100);
    const grandTotal = subTotal - discount + taxAmount;

    const handleSaveInvoice = () => {
        if (!selectedParty || invoiceItems.length === 0) {
            toast({ title: "Error", description: "Select a party and add items", status: "error" });
            return;
        }

        const partyName = parties.find(p => p.id === Number(selectedParty))?.name || 'Unknown';

        addTransaction({
            date: new Date().toISOString().split('T')[0],
            type: 'Sale',
            party: partyName,
            amount: grandTotal,
            status: 'Paid',
            items: invoiceItems.map(i => ({ itemId: i.itemId, quantity: i.quantity, price: i.price }))
        });

        toast({ title: "Invoice Saved", status: "success" });
        setInvoiceItems([]);
        setSelectedParty('');
        setDiscount(0);
    };

    // const handlePrint = useReactToPrint({
    //     content: () => componentRef.current,
    //     documentTitle: 'Invoice',
    // });
    const handlePrint = () => {
        window.print(); // Simple fallback or just a placeholder
    };

    return (
        <Box>
            <Flex justify="space-between" align="center" mb={6}>
                <Box>
                    <Heading size="lg" color="gray.700">New Invoice</Heading>
                    <Text color="gray.500">Create and print invoices for customers</Text>
                </Box>
                <HStack spacing={4}>
                    <Button leftIcon={<FiPrinter />} onClick={handlePrint}>Print</Button>
                    <Button leftIcon={<FiSave />} colorScheme="brand" onClick={handleSaveInvoice}>Save Invoice</Button>
                </HStack>
            </Flex>

            <Flex gap={6} direction={{ base: 'column', lg: 'row' }}>
                {/* Left: Input Form */}
                <Box flex="1" bg={bg} p={6} rounded="lg" shadow="sm" h="fit-content">
                    <VStack spacing={4}>
                        <FormControl>
                            <FormLabel>Customer / Party</FormLabel>
                            <HStack>
                                <Select placeholder="Select Customer" value={selectedParty} onChange={(e) => setSelectedParty(e.target.value)}>
                                    {parties.filter(p => p.type === 'Customer').map(p => (
                                        <option key={p.id} value={p.id}>{p.name}</option>
                                    ))}
                                </Select>
                                <IconButton aria-label="Add Party" icon={<FiPlus />} />
                            </HStack>
                        </FormControl>

                        <Divider />

                        <FormControl>
                            <FormLabel>Select Product</FormLabel>
                            <Select placeholder="Search product..." value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)}>
                                {inventory.map(item => (
                                    <option key={item.id} value={item.id}>
                                        {item.name} (Stock: {item.stock}) - Rs. {item.price}
                                    </option>
                                ))}
                            </Select>
                        </FormControl>

                        <HStack w="full" align="end">
                            <FormControl>
                                <FormLabel>Quantity</FormLabel>
                                <NumberInput min={1} value={quantity} onChange={(_, val) => setQuantity(val)}>
                                    <NumberInputField />
                                    <NumberInputStepper>
                                        <NumberIncrementStepper />
                                        <NumberDecrementStepper />
                                    </NumberInputStepper>
                                </NumberInput>
                            </FormControl>
                            <Button leftIcon={<FiPlus />} colorScheme="brand" onClick={handleAddItem}>Add</Button>
                        </HStack>
                    </VStack>
                </Box>

                {/* Right: Invoice Preview */}
                <Box flex="1.5" bg="white" p={8} rounded="lg" shadow="sm" ref={componentRef}>
                    <Flex justify="space-between" mb={8}>
                        <Box>
                            <Heading size="md" mb={1} color="brand.600">PASALE STORE</Heading>
                            <Text fontSize="sm" color="gray.500">Kathmandu, Nepal</Text>
                            <Text fontSize="sm" color="gray.500">PAN: 123456789</Text>
                        </Box>
                        <Box textAlign="right">
                            <Heading size="sm" color="gray.600">INVOICE</Heading>
                            <Text fontSize="sm" color="gray.500">Date: {new Date().toLocaleDateString()}</Text>
                            <Text fontSize="sm" color="gray.500">Inv #: {Math.floor(Math.random() * 10000)}</Text>
                        </Box>
                    </Flex>

                    {selectedParty && (
                        <Box mb={6} p={3} bg="gray.50" rounded="md">
                            <Text fontSize="xs" fontWeight="bold" color="gray.500" textTransform="uppercase">Bill To</Text>
                            <Text fontWeight="bold">{parties.find(p => p.id === Number(selectedParty))?.name}</Text>
                        </Box>
                    )}

                    <Table variant="simple" size="sm" mb={6}>
                        <Thead bg="gray.50">
                            <Tr>
                                <Th>Item</Th>
                                <Th isNumeric>Qty</Th>
                                <Th isNumeric>Price</Th>
                                <Th isNumeric>Total</Th>
                                <Th width="40px"></Th>
                            </Tr>
                        </Thead>
                        <Tbody>
                            {invoiceItems.map((item) => (
                                <Tr key={item.id}>
                                    <Td>{item.name}</Td>
                                    <Td isNumeric>{item.quantity}</Td>
                                    <Td isNumeric>{formatCurrency(item.price)}</Td>
                                    <Td isNumeric>{formatCurrency(item.total)}</Td>
                                    <Td>
                                        <IconButton
                                            aria-label="Remove"
                                            icon={<FiTrash2 />}
                                            size="xs"
                                            colorScheme="red"
                                            variant="ghost"
                                            onClick={() => handleRemoveItem(item.id)}
                                        />
                                    </Td>
                                </Tr>
                            ))}
                            {invoiceItems.length === 0 && (
                                <Tr>
                                    <Td colSpan={5} textAlign="center" py={8} color="gray.400">
                                        No items added yet
                                    </Td>
                                </Tr>
                            )}
                        </Tbody>
                    </Table>

                    <VStack align="stretch" spacing={2} borderTop="1px" borderColor="gray.100" pt={4}>
                        <Flex justify="space-between">
                            <Text color="gray.600">Sub Total</Text>
                            <Text fontWeight="bold">{formatCurrency(subTotal)}</Text>
                        </Flex>
                        <Flex justify="space-between" align="center">
                            <Text color="gray.600">Discount (Rs)</Text>
                            <Input
                                size="xs"
                                width="80px"
                                textAlign="right"
                                value={discount}
                                onChange={(e) => setDiscount(Number(e.target.value))}
                            />
                        </Flex>
                        <Flex justify="space-between">
                            <Text color="gray.600">Tax ({taxRate}%)</Text>
                            <Text>{formatCurrency(taxAmount)}</Text>
                        </Flex>
                        <Divider />
                        <Flex justify="space-between" py={2}>
                            <Heading size="md" color="brand.600">Grand Total</Heading>
                            <Heading size="md" color="brand.600">{formatCurrency(grandTotal)}</Heading>
                        </Flex>
                    </VStack>

                    {/* Print Footer */}
                    <Box display="none" sx={{ '@media print': { display: 'block', mt: 10, textAlign: 'center' } }}>
                        <Text fontSize="sm" color="gray.500">Thank you for your business!</Text>
                    </Box>
                </Box>
            </Flex>
        </Box>
    );
}
