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
    SimpleGrid,
    Image,
    InputGroup,
    InputRightElement,
    IconButton,
    Icon,
    HStack,
    Divider,
    Flex,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { register, handleSubmit } = useForm();
    const [showPassword, setShowPassword] = useState(false);
    const [isLogin, setIsLogin] = useState(true);

    const bg = useColorModeValue('gray.50', 'gray.900');
    const cardBg = useColorModeValue('white', 'gray.800');
    const accentGradient = 'linear(to-r, brand.500, brand.300)';

    const onSubmit = (data: any) => {
        login({ name: 'User', email: data.email }); // Mock login
        navigate('/user-type');
    };

    return (
        <Flex minH="100vh" w="100vw" bg={bg} align="center" justify="center" px={4} overflow="hidden">
            <Container maxW="container.lg" p={0}>
                <SimpleGrid columns={{ base: 1, md: 2 }} shadow="2xl" rounded="2xl" overflow="hidden" bg={cardBg}>

                    {/* Left Side: Brand/Image */}
                    <Box
                        bgGradient={accentGradient}
                        p={10}
                        display="flex"
                        flexDirection="column"
                        justifyContent="center"
                        alignItems="center"
                        color="white"
                        position="relative"
                    >
                        <VStack spacing={6} zIndex={1} textAlign="center">
                            <Heading size="3xl" fontFamily="heading">Pasale</Heading>
                            <Text fontSize="lg" opacity={0.9}>
                                {isLogin ? "Welcome back! Manage your business with ease." : "Join us and streamline your business today."}
                            </Text>
                        </VStack>
                        {/* Decorative Circles */}
                        <Box position="absolute" top="-10%" left="-10%" w="200px" h="200px" bg="whiteAlpha.100" rounded="full" />
                        <Box position="absolute" bottom="-10%" right="-10%" w="150px" h="150px" bg="whiteAlpha.200" rounded="full" />
                    </Box>

                    {/* Right Side: Form */}
                    <Box p={{ base: 8, md: 12 }}>
                        <VStack spacing={8} align="stretch">
                            <Box textAlign="center">
                                <Heading size="xl" color="brand.600" mb={2}>
                                    {isLogin ? "Sign In" : "Create Account"}
                                </Heading>
                                <Text color="gray.500">
                                    {isLogin ? "Enter your details to proceed" : "Fill in the details to get started"}
                                </Text>
                            </Box>

                            <form onSubmit={handleSubmit(onSubmit)}>
                                <VStack spacing={5}>
                                    <FormControl isRequired>
                                        <FormLabel>Email Address</FormLabel>
                                        <InputGroup>
                                            <Input
                                                type="email"
                                                placeholder="your@email.com"
                                                size="lg"
                                                rounded="md"
                                                bg={useColorModeValue('gray.50', 'whiteAlpha.50')}
                                                {...register('email', { required: true })}
                                            />
                                            <InputRightElement height="100%" mr={2}>
                                                <Icon as={FiMail} color="gray.400" />
                                            </InputRightElement>
                                        </InputGroup>
                                    </FormControl>

                                    <FormControl isRequired>
                                        <FormLabel>Password</FormLabel>
                                        <InputGroup size="lg">
                                            <Input
                                                type={showPassword ? 'text' : 'password'}
                                                placeholder="••••••••"
                                                rounded="md"
                                                bg={useColorModeValue('gray.50', 'whiteAlpha.50')}
                                                {...register('password', { required: true })}
                                            />
                                            <InputRightElement height="100%" mr={2}>
                                                <IconButton
                                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                                    icon={showPassword ? <FiEyeOff /> : <FiEye />}
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                />
                                            </InputRightElement>
                                        </InputGroup>
                                    </FormControl>

                                    {isLogin && (
                                        <Box w="full" textAlign="right">
                                            <Text fontSize="sm" color="brand.500" cursor="pointer" _hover={{ textDecor: 'underline' }}>
                                                Forgot Password?
                                            </Text>
                                        </Box>
                                    )}

                                    <Button
                                        colorScheme="brand"
                                        size="lg"
                                        w="full"
                                        type="submit"
                                        shadow="md"
                                        _hover={{ transform: 'translateY(-2px)', shadow: 'lg' }}
                                    >
                                        {isLogin ? "Sign In" : "Sign Up"}
                                    </Button>
                                </VStack>
                            </form>

                            <HStack>
                                <Divider />
                                <Text fontSize="sm" color="gray.400" whiteSpace="nowrap">OR CONTINUE WITH</Text>
                                <Divider />
                            </HStack>

                            <Button variant="outline" size="lg" w="full" leftIcon={<FcGoogle />}>
                                Google
                            </Button>

                            <Box textAlign="center" pt={2}>
                                <Text fontSize="sm" color="gray.600">
                                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                                    <Text
                                        as="span"
                                        color="brand.500"
                                        fontWeight="bold"
                                        cursor="pointer"
                                        onClick={() => setIsLogin(!isLogin)}
                                    >
                                        {isLogin ? "Sign Up" : "Sign In"}
                                    </Text>
                                </Text>
                            </Box>
                        </VStack>
                    </Box>
                </SimpleGrid>
            </Container>
        </Flex>
    );
}
