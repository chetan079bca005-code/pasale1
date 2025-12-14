import React from 'react';
import {
    Box,
    Flex,
    Stat,
    StatLabel,
    StatNumber,
    StatHelpText,
    StatArrow,
    Icon,
    useColorModeValue,
} from '@chakra-ui/react';
import { IconType } from 'react-icons';

interface SummaryCardProps {
    title: string;
    amount: string;
    percentage?: number;
    icon: IconType;
    color: string;
}

export const SummaryCard = ({ title, amount, percentage, icon, color }: SummaryCardProps) => {
    const isPositive = percentage && percentage > 0;

    const bg = useColorModeValue('white', 'gray.800');
    const labelColor = useColorModeValue('gray.500', 'gray.400');
    const borderColor = useColorModeValue('gray.100', 'gray.700');

    return (
        <Box
            px={4}
            py={5}
            bg={bg}
            shadow="sm"
            rounded="lg"
            borderLeft="4px solid"
            borderRight="1px solid"
            borderTop="1px solid"
            borderBottom="1px solid"
            borderLeftColor={color}
            borderRightColor={borderColor}
            borderTopColor={borderColor}
            borderBottomColor={borderColor}
        >
            <Flex justifyContent="space-between">
                <Box pl={2}>
                    <Stat>
                        <StatLabel color={labelColor} fontWeight="medium" isTruncated>
                            {title}
                        </StatLabel>
                        <StatNumber fontSize="2xl" fontWeight="bold">
                            {amount}
                        </StatNumber>
                        {percentage !== undefined && (
                            <StatHelpText>
                                <StatArrow type={isPositive ? 'increase' : 'decrease'} />
                                {Math.abs(percentage)}%
                            </StatHelpText>
                        )}
                    </Stat>
                </Box>
                <Flex
                    alignItems="center"
                    justifyContent="center"
                    w={12}
                    h={12}
                    bg={`${color}15`}
                    rounded="full"
                >
                    <Icon as={icon} w={6} h={6} color={color} />
                </Flex>
            </Flex>
        </Box>
    );
};
