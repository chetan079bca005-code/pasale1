import React from 'react';
import {
    Box,
    Heading,
    VStack,
    Text,
    Badge,
    Flex,
    Button,
    useColorModeValue,
    Icon,
} from '@chakra-ui/react';
import { FiAlertCircle, FiArrowRight, FiPackage } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const lowStockItems = [
    { id: 1, name: 'Wireless Mouse', stock: 2, limit: 5 },
    { id: 2, name: 'USB-C Cable', stock: 1, limit: 10 },
    { id: 3, name: 'Monitor Stand', stock: 0, limit: 3 },
    { id: 4, name: 'Mechanical Keyboard', stock: 3, limit: 8 },
];

import { useTranslation } from 'react-i18next';

export const LowStockAlert = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const bg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('orange.100', 'gray.700');
    const headingColor = useColorModeValue('gray.700', 'white');
    const itemBg = useColorModeValue('gray.50', 'gray.700');
    const textColor = useColorModeValue('gray.700', 'gray.200');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    return (
        <Box
            p={6}
            bg={bg}
            boxShadow="sm"
            rounded="xl"
            borderWidth="1px"
            borderColor={borderColor}
            h="full"
        >
            <Flex alignItems="center" mb={6} justify="space-between">
                <Flex alignItems="center">
                    <Box p={2} bg="orange.100" rounded="full" mr={3}>
                        <Icon as={FiAlertCircle} color="orange.500" boxSize={5} />
                    </Box>
                    <Box>
                        <Heading size="md" color={headingColor} lineHeight="1.2">{t('dashboard.lowStock')}</Heading>
                        <Text fontSize="xs" color={subTextColor}>{t('dashboard.attention')}</Text>
                    </Box>
                </Flex>
                <Badge colorScheme="orange" variant="solid" rounded="full" px={2}>
                    {lowStockItems.length} {t('dashboard.items')}
                </Badge>
            </Flex>

            <VStack spacing={3} align="stretch" mb={4}>
                {lowStockItems.map((item) => (
                    <Flex
                        key={item.id}
                        justify="space-between"
                        align="center"
                        p={3}
                        bg={itemBg}
                        rounded="lg"
                        transition="all 0.2s"
                        _hover={{ transform: 'translateY(-1px)', shadow: 'sm' }}
                    >
                        <Box>
                            <Text fontWeight="semibold" color={textColor} fontSize="sm">{item.name}</Text>
                            <Text fontSize="xs" color={subTextColor} mt={0.5}>
                                {t('dashboard.minStock')}: {item.limit}
                            </Text>
                        </Box>
                        <Box textAlign="right">
                            <Text fontSize="xs" color={subTextColor} mb={0.5}>{t('dashboard.current')}</Text>
                            <Badge
                                colorScheme={item.stock === 0 ? 'red' : 'orange'}
                                variant="subtle"
                                fontSize="0.8em"
                            >
                                {item.stock} {t('dashboard.units')}
                            </Badge>
                        </Box>
                    </Flex>
                ))}
            </VStack>

            <Button
                mt="auto"
                colorScheme="orange"
                variant="ghost"
                size="sm"
                w="full"
                rightIcon={<FiArrowRight />}
                onClick={() => navigate('/inventory')}
                _hover={{ bg: 'orange.50', color: 'orange.600' }}
            >
                {t('dashboard.viewInventory')}
            </Button>
        </Box>
    );
};
