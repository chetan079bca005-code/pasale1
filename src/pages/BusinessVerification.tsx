import React, { useEffect } from 'react';
import {
    Box,
    Heading,
    Text,
    VStack,
    FormControl,
    FormLabel,
    Input,
    Button,
    Container,
    useColorModeValue,
    useToast,
    Flex,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useBusinessStore } from '../store/businessStore';

interface BusinessData {
    businessName: string;
    panNumber: string;
    ownerName: string;
}

export default function BusinessVerification() {
    const navigate = useNavigate();
    const setBusinessDetails = useBusinessStore((state) => state.setBusinessDetails);
    const userType = useBusinessStore((state) => state.userType);
    const { register, handleSubmit, formState: { errors } } = useForm<BusinessData>();
    const toast = useToast();

    const bg = useColorModeValue('gray.50', 'gray.900');
    const cardBg = useColorModeValue('white', 'gray.800');

    useEffect(() => {
        // If user landed here without selecting type, redirect back
        if (userType !== 'business') {
            navigate('/user-type');
        }
    }, [userType, navigate]);

    const onSubmit = (data: BusinessData) => {
        setBusinessDetails(data);
        toast({
            title: "Business Verified",
            description: "Your business account is ready.",
            status: "success",
            duration: 2000,
        });
        navigate('/dashboard');
    };

    return (
        <Flex minH="100vh" w="100vw" bg={bg} align="center" justify="center" px={4} overflow="hidden">
            <Container maxW="lg" bg={cardBg} p={8} rounded="xl" shadow="xl">
                <VStack spacing={8}>
                    <Box textAlign="center">
                        <Heading size="xl" mb={2}>Business Verification</Heading>
                        <Text color="gray.500">Please provide your legitimate business details.</Text>
                    </Box>

                    <form onSubmit={handleSubmit(onSubmit)} style={{ width: '100%' }}>
                        <VStack spacing={5}>
                            <FormControl isInvalid={!!errors.businessName} isRequired>
                                <FormLabel>Business Name</FormLabel>
                                <Input
                                    size="lg"
                                    placeholder="e.g. Nepal Traders Pvt. Ltd."
                                    {...register('businessName', { required: true })}
                                />
                            </FormControl>

                            <FormControl isInvalid={!!errors.panNumber} isRequired>
                                <FormLabel>PAN / VAT Number</FormLabel>
                                <Input
                                    size="lg"
                                    placeholder="e.g. 123456789"
                                    {...register('panNumber', { required: true, minLength: 9 })}
                                />
                            </FormControl>

                            <FormControl isInvalid={!!errors.ownerName} isRequired>
                                <FormLabel>Owner Name</FormLabel>
                                <Input
                                    size="lg"
                                    placeholder="e.g. Ram Bahadur"
                                    {...register('ownerName', { required: true })}
                                />
                            </FormControl>

                            <Button
                                colorScheme="brand"
                                size="lg"
                                w="full"
                                type="submit"
                                mt={4}
                            >
                                Verify & Continue
                            </Button>
                        </VStack>
                    </form>
                </VStack>
            </Container>
        </Flex>
    );
}
