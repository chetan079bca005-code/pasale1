import React, { useState } from 'react';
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
    VStack,
    HStack,
    useToast,
    Select,
    Image,
    Box,
    Text,
    Center,
    Icon,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useData } from '../context/DataContext';
import { FiUploadCloud, FiX } from 'react-icons/fi';

interface ItemFormProps {
    isOpen: boolean;
    onClose: () => void;
}

interface ItemFormData {
    name: string;
    sku: string;
    category: string;
    stock: number;
    price: number;
    costPrice: number;
    tax: number;
}

export const ItemForm = ({ isOpen, onClose }: ItemFormProps) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<ItemFormData>();
    const { addItem } = useData();
    const toast = useToast();
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setImagePreview(null);
    };

    const onSubmit = (data: ItemFormData) => {
        addItem({
            ...data,
            stock: Number(data.stock),
            price: Number(data.price),
            costPrice: Number(data.costPrice),
            tax: Number(data.tax),
            image: imagePreview || undefined,
        });

        toast({
            title: 'Item added.',
            description: "We've added the new item to your inventory.",
            status: 'success',
            duration: 3000,
            isClosable: true,
        });

        reset();
        setImagePreview(null);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="lg">
            <ModalOverlay backdropFilter='blur(4px)' />
            <ModalContent>
                <ModalHeader>Add New Inventory Item</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <VStack spacing={4} as="form" id="add-item-form" onSubmit={handleSubmit(onSubmit)}>

                        {/* Image Upload Area */}
                        <FormControl>
                            <FormLabel>Product Image</FormLabel>
                            <Box
                                borderWidth="2px"
                                borderStyle="dashed"
                                borderColor="gray.300"
                                rounded="md"
                                p={4}
                                textAlign="center"
                                position="relative"
                                _hover={{ borderColor: 'brand.500', bg: 'gray.50' }}
                                transition="all 0.2s"
                            >
                                {imagePreview ? (
                                    <Box position="relative">
                                        <Image src={imagePreview} alt="Preview" maxH="200px" mx="auto" objectFit="contain" rounded="md" />
                                        <IconButton
                                            aria-label="Remove image"
                                            icon={<FiX />}
                                            size="sm"
                                            colorScheme="red"
                                            position="absolute"
                                            top="-2"
                                            right="-2"
                                            rounded="full"
                                            onClick={removeImage}
                                        />
                                    </Box>
                                ) : (
                                    <Button as="label" variant="unstyled" w="full" h="full" cursor="pointer">
                                        <VStack spacing={2} py={6}>
                                            <Icon as={FiUploadCloud} w={8} h={8} color="gray.400" />
                                            <Text fontSize="sm" color="gray.500">Click to upload image</Text>
                                        </VStack>
                                        <Input type="file" hidden accept="image/*" onChange={handleImageChange} />
                                    </Button>
                                )}
                            </Box>
                        </FormControl>

                        <FormControl isInvalid={!!errors.name}>
                            <FormLabel>Item Name</FormLabel>
                            <Input placeholder="e.g. Basmati Rice" {...register('name', { required: true })} />
                        </FormControl>

                        <HStack w="full">
                            <FormControl isInvalid={!!errors.sku}>
                                <FormLabel>SKU</FormLabel>
                                <Input placeholder="e.g. RICE-001" {...register('sku', { required: true })} />
                            </FormControl>
                            <FormControl isInvalid={!!errors.category}>
                                <FormLabel>Category</FormLabel>
                                <Select placeholder="Select category" {...register('category', { required: true })}>
                                    <option value="Grains">Grains</option>
                                    <option value="Essentials">Essentials</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Others">Others</option>
                                </Select>
                            </FormControl>
                        </HStack>

                        <HStack w="full">
                            <FormControl isInvalid={!!errors.costPrice}>
                                <FormLabel>Cost Price</FormLabel>
                                <Input type="number" placeholder="0.00" {...register('costPrice', { required: true })} />
                            </FormControl>
                            <FormControl isInvalid={!!errors.price}>
                                <FormLabel>Selling Price</FormLabel>
                                <Input type="number" placeholder="0.00" {...register('price', { required: true })} />
                            </FormControl>
                        </HStack>

                        <HStack w="full">
                            <FormControl isInvalid={!!errors.stock}>
                                <FormLabel>Initial Stock</FormLabel>
                                <Input type="number" placeholder="0" {...register('stock', { required: true })} />
                            </FormControl>
                            <FormControl isInvalid={!!errors.tax}>
                                <FormLabel>Tax (%)</FormLabel>
                                <Input type="number" placeholder="0" defaultValue={13} {...register('tax')} />
                            </FormControl>
                        </HStack>
                    </VStack>
                </ModalBody>

                <ModalFooter bg="gray.50" roundedBottom="md">
                    <Button variant="ghost" mr={3} onClick={onClose}>
                        Cancel
                    </Button>
                    <Button colorScheme="brand" type="submit" form="add-item-form">
                        Save Item
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
};

// Helper for IconButton
import { IconButton } from '@chakra-ui/react';
