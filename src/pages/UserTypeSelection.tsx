import React from 'react';
import {
    Box,
    Heading,
    Text,
    SimpleGrid,
    Card,
    CardBody,
    VStack,
    Button,
    Icon,
    useColorModeValue,
    Container,
    Flex,
} from '@chakra-ui/react';
import { FiBriefcase, FiUser } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useBusinessStore } from '../store/businessStore';

export default function UserTypeSelection() {
    const navigate = useNavigate();
    const setUserType = useBusinessStore((state) => state.setUserType);

    const bg = useColorModeValue('gray.50', 'gray.900');
    const cardBg = useColorModeValue('white', 'gray.800');
    const hoverBorder = useColorModeValue('brand.500', 'brand.400');

    const handleSelect = (type: 'personal' | 'business') => {
        setUserType(type);
        if (type === 'business') {
            navigate('/verify-business');
        } else {
            navigate('/setup-profile');
        }
    };

    return (
        <Flex minH="100vh" w="100vw" bg={bg} align="center" justify="center" px={4} overflow="hidden">
            <Container maxW="container.md">
                <VStack spacing={8} mb={10} textAlign="center">
                    <Heading size="2xl" color="brand.600">Welcome to Pasale</Heading>
                    <Text fontSize="xl" color="gray.500">How will you be using Pasale today?</Text>
                </VStack>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
                    {/* Personal Use Card */}
                    <Card
                        bg={cardBg}
                        shadow="xl"
                        cursor="pointer"
                        transition="all 0.3s"
                        borderWidth="2px"
                        borderColor="transparent"
                        _hover={{ transform: 'translateY(-5px)', borderColor: hoverBorder, shadow: '2xl' }}
                        onClick={() => handleSelect('personal')}
                    >
                        <CardBody py={10}>
                            <VStack spacing={6}>
                                <Box p={4} bg="blue.50" rounded="full" color="blue.500">
                                    <Icon as={FiUser} w={10} h={10} />
                                </Box>
                                <Heading size="lg">Personal Use</Heading>
                                <Text textAlign="center" color="gray.500">
                                    Track your personal expenses, manage daily budget, and keep your finances in check effortlessly.
                                </Text>
                                <Button variant="outline" colorScheme="blue" size="lg" w="full">Select Personal</Button>
                            </VStack>
                        </CardBody>
                    </Card>

                    {/* Business Use Card */}
                    <Card
                        bg={cardBg}
                        shadow="xl"
                        cursor="pointer"
                        transition="all 0.3s"
                        borderWidth="2px"
                        borderColor="transparent"
                        _hover={{ transform: 'translateY(-5px)', borderColor: hoverBorder, shadow: '2xl' }}
                        onClick={() => handleSelect('business')}
                    >
                        <CardBody py={10}>
                            <VStack spacing={6}>
                                <Box p={4} bg="brand.50" rounded="full" color="brand.500">
                                    <Icon as={FiBriefcase} w={10} h={10} />
                                </Box>
                                <Heading size="lg">Business Use</Heading>
                                <Text textAlign="center" color="gray.500">
                                    Complete solution for your shop. Manage inventory, sales, billing, and generate reports.
                                </Text>
                                <Button colorScheme="brand" size="lg" w="full">Select Business</Button>
                            </VStack>
                        </CardBody>
                    </Card>
                </SimpleGrid>
            </Container>
        </Flex>
    );
}
