import React from 'react';
import {
    Box,
    Flex,
    Avatar,
    HStack,
    IconButton,
    Button,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    MenuDivider,
    useDisclosure,
    useColorModeValue,
    Text,
    Input,
    InputGroup,
    InputLeftElement,
    Icon,
    VStack,
    Badge,
    useColorMode,
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverBody,
    PopoverArrow,
    PopoverCloseButton,
    List,
    ListItem,
} from '@chakra-ui/react';
import { FiMenu, FiBell, FiChevronDown, FiPlus, FiSearch, FiMoon, FiSun, FiGlobe, FiLogOut, FiActivity, FiShoppingCart, FiAlertCircle } from 'react-icons/fi';
import { useSearch } from '../context/SearchContext';
import { TransactionForm } from './TransactionForm';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
    onOpen: () => void;
}

export const Header = ({ onOpen }: HeaderProps) => {
    const { isOpen, onOpen: onModalOpen, onClose: onModalClose } = useDisclosure();
    const { searchTerm, setSearchTerm } = useSearch();
    const { colorMode, toggleColorMode } = useColorMode();
    const { logout } = useAuth();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const bg = useColorModeValue('white', 'gray.900');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'np' : 'en';
        i18n.changeLanguage(newLang);
    };

    // Mock Notifications
    const notifications = [
        { id: 1, text: "New order received", icon: FiShoppingCart, color: "green.500", time: "2m ago" },
        { id: 2, text: "Low stock alert: Rice", icon: FiAlertCircle, color: "red.500", time: "1h ago" },
        { id: 3, text: "Daily backup success", icon: FiActivity, color: "blue.500", time: "3h ago" },
    ];

    return (
        <Box px={4} height="20" position="sticky" top="0" zIndex="100" bg={bg} borderBottomWidth="1px" borderBottomColor={borderColor} transition="background-color 0.2s">
            <Flex h="20" alignItems="center" justifyContent="space-between">
                <IconButton
                    display={{ base: 'flex', md: 'none' }}
                    onClick={onOpen}
                    variant="outline"
                    aria-label="open menu"
                    icon={<FiMenu />}
                />

                <Text
                    display={{ base: 'flex', md: 'none' }}
                    fontSize="2xl"
                    fontFamily="monospace"
                    fontWeight="bold">
                    Pasale
                </Text>

                <HStack spacing={{ base: '0', md: '6' }}>
                    <InputGroup w={{ base: 'full', md: '300px' }} display={{ base: 'none', md: 'flex' }}>
                        <InputLeftElement pointerEvents="none">
                            <Icon as={FiSearch} color="gray.300" />
                        </InputLeftElement>
                        <Input
                            placeholder={t('common.search')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>

                    <Button
                        leftIcon={<FiPlus />}
                        colorScheme="brand"
                        variant="solid"
                        size="sm"
                        display={{ base: 'none', md: 'flex' }}
                        onClick={onModalOpen}
                    >
                        {t('common.addNew')}
                    </Button>
                </HStack>

                <HStack spacing={{ base: '0', md: '6' }}>

                    <IconButton
                        size="lg"
                        variant="ghost"
                        aria-label="Toggle Language"
                        onClick={toggleLanguage}
                        icon={
                            <HStack spacing={1}>
                                <FiGlobe />
                                <Text fontSize="xs" fontWeight="bold">{i18n.language.toUpperCase()}</Text>
                            </HStack>
                        }
                    />

                    <IconButton
                        size="lg"
                        variant="ghost"
                        aria-label="Toggle Theme"
                        onClick={toggleColorMode}
                        icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
                    />

                    {/* Popover Notification */}
                    <Popover placement='bottom-end'>
                        <PopoverTrigger>
                            <Box position="relative" cursor="pointer">
                                <IconButton
                                    size="lg"
                                    variant="ghost"
                                    aria-label="open notifications"
                                    icon={<FiBell />}
                                />
                                <Badge
                                    position="absolute"
                                    top="2"
                                    right="2"
                                    colorScheme="red"
                                    borderRadius="full"
                                    boxSize="2.5"
                                    border={`2px solid ${bg}`} // Dynamic border based on theme
                                />
                            </Box>
                        </PopoverTrigger>
                        <PopoverContent borderColor={borderColor} shadow="lg" _focus={{ boxShadow: 'none' }}>
                            <PopoverArrow />
                            <PopoverHeader pt={4} fontWeight='bold' borderBottomWidth='1px' borderColor={borderColor} display="flex" justifyContent="space-between" alignItems="center">
                                {t('common.notifications')}
                                <Text fontSize="xs" color="brand.500" cursor="pointer" onClick={() => navigate('/notifications')}>View All</Text>
                            </PopoverHeader>
                            <PopoverBody p={0}>
                                <List spacing={0}>
                                    {notifications.map(notif => (
                                        <ListItem key={notif.id} p={3} _hover={{ bg: useColorModeValue('gray.50', 'whiteAlpha.100') }} cursor="pointer">
                                            <Flex align="center">
                                                <Box as={notif.icon} color={notif.color} mr={3} />
                                                <Box flex="1">
                                                    <Text fontSize="sm" fontWeight="medium">{notif.text}</Text>
                                                    <Text fontSize="xs" color="gray.500">{notif.time}</Text>
                                                </Box>
                                            </Flex>
                                        </ListItem>
                                    ))}
                                </List>
                            </PopoverBody>
                        </PopoverContent>
                    </Popover>

                    <Flex alignItems={'center'}>
                        <Menu>
                            <MenuButton py={2} transition="all 0.3s" _focus={{ boxShadow: 'none' }}>
                                <HStack>
                                    <Avatar
                                        size={'sm'}
                                        src={'https://images.unsplash.com/photo-1619946794135-5bc917a27793?ixlib=rb-0.3.5&q=80&fm=jpg&crop=faces&fit=crop&h=200&w=200&s=b616b2c5b373a80ffc9636ba24f7a4a9'}
                                    />
                                    <VStack
                                        display={{ base: 'none', md: 'flex' }}
                                        alignItems="flex-start"
                                        spacing="1px"
                                        ml="2">
                                        <Text fontSize="sm" color={useColorModeValue('gray.700', 'white')}>Demo User</Text>
                                        <Text fontSize="xs" color="gray.600">
                                            Admin
                                        </Text>
                                    </VStack>
                                    <Box display={{ base: 'none', md: 'flex' }}>
                                        <FiChevronDown />
                                    </Box>
                                </HStack>
                            </MenuButton>
                            <MenuList
                                bg={bg}
                                borderColor={borderColor}>
                                <MenuItem onClick={() => navigate('/settings')}>{t('common.profile')}</MenuItem>
                                <MenuItem onClick={() => navigate('/settings')}>{t('common.settings')}</MenuItem>
                                <MenuDivider />
                                <MenuItem onClick={handleLogout} icon={<FiLogOut />}>{t('common.logout')}</MenuItem>
                            </MenuList>
                        </Menu>
                    </Flex>
                </HStack>
            </Flex>
            <TransactionForm isOpen={isOpen} onClose={onModalClose} />
        </Box>
    );
};
