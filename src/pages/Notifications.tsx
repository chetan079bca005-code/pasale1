import React from 'react';
import {
    Box,
    Heading,
    Text,
    VStack,
    HStack,
    Icon,
    Badge,
    useColorModeValue,
    Flex,
    Divider,
} from '@chakra-ui/react';
import { FiAlertCircle, FiShoppingBag, FiInfo, FiActivity } from 'react-icons/fi';
import { useData } from '../context/DataContext';
import { formatCurrency } from '../utils/currency';
import { useTranslation } from 'react-i18next';

export default function Notifications() {
    const { t } = useTranslation();
    const { inventory, transactions } = useData();
    const cardBg = useColorModeValue('white', 'gray.700');

    const textColor = useColorModeValue('gray.700', 'white');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');

    // Generate dynamic notifications
    const lowStockItems = inventory.filter(item => item.stock < 10);
    const recentHighValueSales = transactions
        .filter(t => t.type === 'Sale' && t.amount > 10000)
        .slice(0, 3);

    return (
        <Box>
            <Box mb={8}>
                <Heading size="lg" mb={2} color={textColor}>{t('common.notifications')}</Heading>
                <Text color={subTextColor}>System alerts and activities</Text>
            </Box>

            <VStack spacing={4} align="stretch" maxW="3xl">
                {/* Low Stock Alerts */}
                {lowStockItems.map(item => (
                    <Box key={`stock-${item.id}`} p={4} bg={cardBg} shadow="sm" rounded="lg" borderLeft="4px solid" borderColor="red.500">
                        <Flex justify="space-between" align="center">
                            <HStack spacing={4}>
                                <Icon as={FiAlertCircle} color="red.500" w={6} h={6} />
                                <Box>
                                    <Text fontWeight="bold" color={textColor}>Low Stock Alert</Text>
                                    <Text fontSize="sm" color={subTextColor}>
                                        {item.name} is running low ({item.stock} units remaining).
                                    </Text>
                                </Box>
                            </HStack>
                            <Badge colorScheme="red">Urgent</Badge>
                        </Flex>
                    </Box>
                ))}

                {/* High Value Sales */}
                {recentHighValueSales.map(t => (
                    <Box key={`sale-${t.id}`} p={4} bg={cardBg} shadow="sm" rounded="lg" borderLeft="4px solid" borderColor="green.500">
                        <Flex justify="space-between" align="center">
                            <HStack spacing={4}>
                                <Icon as={FiShoppingBag} color="green.500" w={6} h={6} />
                                <Box>
                                    <Text fontWeight="bold" color={textColor}>High Value Sale</Text>
                                    <Text fontSize="sm" color={subTextColor}>
                                        Received {formatCurrency(t.amount)} from {t.party}.
                                    </Text>
                                </Box>
                            </HStack>
                            <Text fontSize="xs" color="gray.400">{t.date}</Text>
                        </Flex>
                    </Box>
                ))}

                {/* System Logs (Mock) */}
                <Box p={4} bg={cardBg} shadow="sm" rounded="lg" borderLeft="4px solid" borderColor="blue.500">
                    <Flex justify="space-between" align="center">
                        <HStack spacing={4}>
                            <Icon as={FiActivity} color="blue.500" w={6} h={6} />
                            <Box>
                                <Text fontWeight="bold" color={textColor}>System Backup</Text>
                                <Text fontSize="sm" color={subTextColor}>
                                    Daily data backup completed successfully.
                                </Text>
                            </Box>
                        </HStack>
                        <Text fontSize="xs" color="gray.400">2 hours ago</Text>
                    </Flex>
                </Box>

                <Box p={4} bg={cardBg} shadow="sm" rounded="lg" borderLeft="4px solid" borderColor="gray.500">
                    <Flex justify="space-between" align="center">
                        <HStack spacing={4}>
                            <Icon as={FiInfo} color="gray.500" w={6} h={6} />
                            <Box>
                                <Text fontWeight="bold" color={textColor}>New Feature</Text>
                                <Text fontSize="sm" color={subTextColor}>
                                    Multi-language support is now available in settings.
                                </Text>
                            </Box>
                        </HStack>
                        <Text fontSize="xs" color="gray.400">Just now</Text>
                    </Flex>
                </Box>
            </VStack>
        </Box>
    );
}
