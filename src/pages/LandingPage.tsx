import React from 'react';
import {
    Box,
    Heading,
    Container,
    Text,
    Button,
    Stack,
    Icon,
    useColorModeValue,
    Flex,
    VStack,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FiArrowRight, FiActivity, FiBriefcase, FiLock } from 'react-icons/fi';

const MotionBox = motion(Box);
const MotionHeading = motion(Heading);
const MotionText = motion(Text);

export default function LandingPage() {
    const navigate = useNavigate();
    const { logout } = useAuth(); // Destructure logout

    const bg = useColorModeValue('white', 'gray.900');
    const accentColor = useColorModeValue('brand.600', 'brand.300');

    // ... (animations remain same)

    const handleGetStarted = () => {
        logout();
        navigate('/login');
    };

    // Animation variants
    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <Flex
            minH="100vh"
            w="100vw"
            align="center"
            justify="center"
            bg={bg}
            overflow="hidden"
            px={4}
            position="relative"
        >
            {/* Background Decor */}
            <Box
                position="absolute"
                top="-10%"
                right="-5%"
                w="500px"
                h="500px"
                bgGradient="radial(brand.400, transparent 60%)"
                opacity={0.1}
                filter="blur(50px)"
            />
            <Box
                position="absolute"
                bottom="-10%"
                left="-5%"
                w="600px"
                h="600px"
                bgGradient="radial(blue.400, transparent 60%)"
                opacity={0.1}
                filter="blur(60px)"
            />

            <Container maxW={'4xl'} zIndex={10}>
                <Stack
                    as={motion.div}
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    spacing={8}
                    align={'center'}
                    textAlign={'center'}
                >
                    <MotionBox variants={fadeInUp}>
                        <Flex
                            justify="center"
                            align="center"
                            bg="brand.50"
                            color="brand.600"
                            rounded="full"
                            p={3}
                            mb={4}
                            boxShadow="md"
                            width="fit-content"
                            mx="auto"
                        >
                            <Icon as={FiActivity} w={6} h={6} />
                        </Flex>
                    </MotionBox>

                    <MotionHeading
                        variants={fadeInUp}
                        fontWeight={900}
                        fontSize={{ base: '5xl', md: '7xl', lg: '8xl' }}
                        lineHeight={'110%'}
                        color={useColorModeValue('gray.900', 'white')}
                        letterSpacing="tight"
                    >
                        Welcome to <br />
                        <Text as={'span'} color="transparent" bgGradient="linear(to-r, brand.400, purple.500, brand.600)" bgClip="text" style={{ WebkitTextStroke: '0px' }}>
                            Pasale
                        </Text>
                    </MotionHeading>

                    <MotionText variants={fadeInUp} color={'gray.500'} fontSize={{ base: 'xl', md: '2xl' }} maxW={'3xl'} fontWeight="light">
                        Experience the future of business management. <br />
                        <Text as="span" fontWeight="bold" color="brand.500">Beautiful.</Text> Fast. Secure.
                    </MotionText>

                    <MotionBox variants={fadeInUp} py={6}>
                        <Box
                            position="relative"
                            rounded="2xl"
                            boxShadow="2xl"
                            bg={useColorModeValue('whiteAlpha.800', 'whiteAlpha.100')}
                            backdropFilter="blur(20px)"
                            border="1px solid"
                            borderColor={useColorModeValue('gray.200', 'whiteAlpha.200')}
                            p={2}
                            overflow="hidden"
                            _hover={{ transform: 'scale(1.02)', transition: 'all 0.4s ease' }}
                        >
                            <Flex gap={4} p={6} direction={{ base: 'column', sm: 'row' }}>
                                <Button
                                    size={'lg'}
                                    rounded={'xl'}
                                    px={10}
                                    h={14}
                                    fontSize="lg"
                                    colorScheme={'brand'}
                                    bgGradient="linear(to-r, brand.500, brand.400)"
                                    _hover={{
                                        bgGradient: "linear(to-r, brand.600, brand.500)",
                                        boxShadow: 'xl',
                                    }}
                                    rightIcon={<FiArrowRight />}
                                    onClick={handleGetStarted}
                                >
                                    Get Started
                                </Button>
                                <Button
                                    size={'lg'}
                                    rounded={'xl'}
                                    px={10}
                                    h={14}
                                    fontSize="lg"
                                    variant={'outline'}
                                    borderWidth="2px"
                                    colorScheme={'gray'}
                                    leftIcon={<FiBriefcase />}
                                    onClick={() => navigate('/login')}
                                    _hover={{
                                        bg: useColorModeValue('gray.50', 'whiteAlpha.100')
                                    }}
                                >
                                    Learn More
                                </Button>
                            </Flex>
                        </Box>
                    </MotionBox>

                    {/* Features Grid Mini */}
                    <MotionBox variants={fadeInUp} pt={8} w="full">
                        <Stack direction={{ base: 'column', md: 'row' }} spacing={8} justify="center" align="center" color="gray.500">
                            <Flex align="center">
                                <Icon as={FiActivity} mr={2} color="green.500" />
                                <Text fontSize="sm" fontWeight="medium">Real-time Analytics</Text>
                            </Flex>
                            <Flex align="center">
                                <Icon as={FiBriefcase} mr={2} color="blue.500" />
                                <Text fontSize="sm" fontWeight="medium">Inventory Management</Text>
                            </Flex>
                            <Flex align="center">
                                <Icon as={FiLock} mr={2} color="purple.500" />
                                <Text fontSize="sm" fontWeight="medium">Secure & Local</Text>
                            </Flex>
                        </Stack>
                    </MotionBox>
                </Stack>
            </Container>
        </Flex>
    );
}
