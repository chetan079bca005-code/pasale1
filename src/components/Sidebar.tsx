import React from 'react';
import {
    Box,
    Flex,
    Icon,
    Text,
    Link as ChakraLink,
    useColorModeValue,
} from '@chakra-ui/react';
import { FiHome, FiDollarSign, FiBox, FiUsers, FiPieChart, FiSettings, FiBell } from 'react-icons/fi';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface NavItemProps {
    icon?: any;
    children: React.ReactNode;
    to: string;
}

const NavItem = ({ icon, children, to }: NavItemProps) => {
    const activeBg = useColorModeValue('brand.50', 'rgba(66, 153, 225, 0.2)');
    const activeColor = useColorModeValue('brand.600', 'brand.200');
    const hoverBg = useColorModeValue('gray.100', 'gray.700');
    const inactiveColor = useColorModeValue('gray.600', 'gray.400');

    return (
        <ChakraLink
            as={NavLink}
            to={to}
            style={{ textDecoration: 'none' }}
            _focus={{ boxShadow: 'none' }}
            w="full"
            display="block"
            rounded="lg"
            _activeLink={{
                bg: activeBg,
                color: activeColor,
                fontWeight: 'bold',
            }}
            _hover={{
                textDecoration: 'none',
                bg: hoverBg,
            }}
            color={inactiveColor}
        >
            <Flex
                align="center"
                p="4"
                mx="4"
                borderRadius="lg"
                role="group"
                cursor="pointer"
                transition="all 0.2s"
            >
                {icon && (
                    <Icon
                        mr="4"
                        fontSize="16"
                        as={icon}
                    />
                )}
                <Text fontSize="md" fontWeight="inherit">{children}</Text>
            </Flex>
        </ChakraLink>
    );
};

export const Sidebar = () => {
    const { t } = useTranslation();
    const bg = useColorModeValue('white', 'gray.900');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const textColor = useColorModeValue('brand.600', 'white');

    const LinkItems = [
        { name: t('common.dashboard'), icon: FiHome, path: '/dashboard' },
        { name: t('common.transactions'), icon: FiDollarSign, path: '/transactions' },
        { name: 'Billing', icon: FiBox, path: '/billing' }, // Added Billing
        { name: t('common.inventory'), icon: FiBox, path: '/inventory' },
        { name: t('common.parties'), icon: FiUsers, path: '/parties' },
        { name: t('common.reports'), icon: FiPieChart, path: '/reports' },
        { name: t('common.notifications'), icon: FiBell, path: '/notifications' },
        { name: t('common.settings'), icon: FiSettings, path: '/settings' },
    ];

    return (
        <Box
            transition="3s ease"
            bg={bg}
            borderRight="1px"
            borderRightColor={borderColor}
            w={{ base: 'full', md: 60 }}
            pos="fixed"
            h="full"
            display={{ base: 'none', md: 'block' }}
        >
            <Flex h="20" alignItems="center" mx="8" justifyContent="space-between">
                <Text fontSize="2xl" fontFamily="monospace" fontWeight="bold" color={textColor}>
                    Pasale
                </Text>
            </Flex>
            {LinkItems.map((link) => (
                <NavItem key={link.name} icon={link.icon} to={link.path}>
                    {link.name}
                </NavItem>
            ))}
        </Box>
    );
};
