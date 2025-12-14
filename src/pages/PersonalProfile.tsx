import React, { useState } from 'react';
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
    Avatar,
    Center,
    useToast,
    Flex,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useBusinessStore } from '../store/businessStore';
import { FiCamera } from 'react-icons/fi';

interface ProfileData {
    name: string;
    email: string;
}

export default function PersonalProfile() {
    const navigate = useNavigate();
    const setPersonalDetails = useBusinessStore((state) => state.setPersonalDetails);
    const { register, handleSubmit, formState: { errors } } = useForm<ProfileData>();
    const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);
    const toast = useToast();

    const bg = useColorModeValue('gray.50', 'gray.900');
    const cardBg = useColorModeValue('white', 'gray.800');

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const onSubmit = (data: ProfileData) => {
        setPersonalDetails({
            ownerName: data.name,
            profileImage: imagePreview
        });

        toast({
            title: "Profile Setup Complete",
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
                        <Heading size="xl" mb={2}>Create Your Profile</Heading>
                        <Text color="gray.500">Let's get your personal account set up</Text>
                    </Box>

                    <form onSubmit={handleSubmit(onSubmit)} style={{ width: '100%' }}>
                        <VStack spacing={6}>
                            <FormControl>
                                <Center>
                                    <Box position="relative" cursor="pointer">
                                        <Avatar size="2xl" src={imagePreview} />
                                        <Box
                                            position="absolute"
                                            bottom="0"
                                            right="0"
                                            bg="brand.500"
                                            color="white"
                                            p={2}
                                            rounded="full"
                                            borderWidth="2px"
                                            borderColor="white"
                                        >
                                            <FiCamera />
                                        </Box>
                                        <Input
                                            type="file"
                                            height="100%"
                                            width="100%"
                                            position="absolute"
                                            top="0"
                                            left="0"
                                            opacity="0"
                                            cursor="pointer"
                                            title="Change photo"
                                            onChange={handleImageChange}
                                        />
                                    </Box>
                                </Center>
                            </FormControl>

                            <FormControl isInvalid={!!errors.name} isRequired>
                                <FormLabel>Full Name</FormLabel>
                                <Input
                                    size="lg"
                                    placeholder="e.g. John Doe"
                                    {...register('name', { required: true })}
                                />
                            </FormControl>

                            <FormControl>
                                <FormLabel>Email (Optional)</FormLabel>
                                <Input
                                    size="lg"
                                    type="email"
                                    placeholder="john@example.com"
                                    {...register('email')}
                                />
                            </FormControl>

                            <Button
                                colorScheme="brand"
                                size="lg"
                                w="full"
                                type="submit"
                                mt={4}
                            >
                                Complete Setup
                            </Button>
                        </VStack>
                    </form>
                </VStack>
            </Container>
        </Flex>
    );
}
