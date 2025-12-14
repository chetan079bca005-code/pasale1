import React from 'react';
import {
    Box,
    Heading,
    Text,
    Tabs,
    TabList,
    TabPanels,
    Tab,
    TabPanel,
    FormControl,
    FormLabel,
    Input,
    Button,
    VStack,
    Switch,
    Flex,
    Avatar,
    Divider,
    useColorModeValue,
} from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

export default function Settings() {
    const { t } = useTranslation();
    const bg = useColorModeValue('white', 'gray.800');
    const textColor = useColorModeValue('gray.700', 'white');
    const subTextColor = useColorModeValue('gray.500', 'gray.400');
    const borderColor = useColorModeValue('gray.100', 'gray.700');

    // Helper for responsive max width - now uses 'full' or 'container.lg' instead of fixed 'lg'
    // and ensures it takes available space in the tab panel
    const formMaxWidth = { base: 'full', lg: 'container.md' };

    return (
        <Box w="full">
            <Box mb={8}>
                <Heading size="lg" mb={2} color={textColor}>{t('common.settings')}</Heading>
                <Text color={subTextColor}>Manage your profile and application preferences</Text>
            </Box>

            <Box bg={bg} rounded="lg" shadow="sm" overflow="hidden" w="full">
                <Tabs orientation="vertical" variant="solid-rounded" colorScheme="brand" p={{ base: 4, md: 6 }} minH="600px" display={{ base: 'block', md: 'flex' }}>
                    <TabList w={{ base: 'full', md: '250px' }} borderRight={{ base: 'none', md: '1px' }} borderBottom={{ base: '1px', md: 'none' }} borderColor={borderColor} mr={{ base: 0, md: 8 }} mb={{ base: 6, md: 0 }}>
                        <Tab mb={2} justifyContent="flex-start">General</Tab>
                        <Tab mb={2} justifyContent="flex-start">Profile</Tab>
                        <Tab mb={2} justifyContent="flex-start">Notifications</Tab>
                        <Tab mb={2} justifyContent="flex-start">Security</Tab>
                    </TabList>

                    <TabPanels flex={1}>
                        {/* General Settings */}
                        <TabPanel p={0} w="full">
                            <Heading size="md" mb={4} color={textColor}>Company Details</Heading>
                            <VStack spacing={4} align="stretch" maxW={formMaxWidth}>
                                <FormControl>
                                    <FormLabel color={textColor}>Company Name</FormLabel>
                                    <Input defaultValue="Pasale Store" bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                </FormControl>
                                <FormControl>
                                    <FormLabel color={textColor}>Currency</FormLabel>
                                    <Input defaultValue="NPR (Rs.)" isReadOnly bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                </FormControl>
                                <FormControl>
                                    <FormLabel color={textColor}>Timezone</FormLabel>
                                    <Input defaultValue="(GMT+05:45) Kathmandu" bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                </FormControl>
                                <Button colorScheme="brand" alignSelf="start">Save Changes</Button>
                            </VStack>
                        </TabPanel>

                        {/* Profile Settings */}
                        <TabPanel p={0} w="full">
                            <Heading size="md" mb={6} color={textColor}>Your Profile</Heading>
                            <Flex align="center" mb={8} direction={{ base: 'column', sm: 'row' }} textAlign={{ base: 'center', sm: 'left' }}>
                                <Avatar size="xl" src="https://images.unsplash.com/photo-1619946794135-5bc917a27793" mr={{ base: 0, sm: 6 }} mb={{ base: 4, sm: 0 }} />
                                <Box>
                                    <Button size="sm" mb={2}>Change Photo</Button>
                                    <Text fontSize="xs" color={subTextColor}>JPG, GIF or PNG. Max size of 800K</Text>
                                </Box>
                            </Flex>

                            <VStack spacing={4} align="stretch" maxW={formMaxWidth}>
                                <Flex gap={4} direction={{ base: 'column', md: 'row' }}>
                                    <FormControl>
                                        <FormLabel color={textColor}>First Name</FormLabel>
                                        <Input defaultValue="Demo" bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                    </FormControl>
                                    <FormControl>
                                        <FormLabel color={textColor}>Last Name</FormLabel>
                                        <Input defaultValue="User" bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                    </FormControl>
                                </Flex>
                                <FormControl>
                                    <FormLabel color={textColor}>Email Address</FormLabel>
                                    <Input defaultValue="demo@pasale.com" bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                </FormControl>
                                <Button colorScheme="brand" alignSelf="start">Update Profile</Button>
                            </VStack>
                        </TabPanel>

                        {/* Notifications */}
                        <TabPanel p={0} w="full">
                            <Heading size="md" mb={6} color={textColor}>Notifications</Heading>
                            <VStack spacing={6} align="stretch" maxW={formMaxWidth}>
                                <Flex justify="space-between" align="center">
                                    <Box>
                                        <Text fontWeight="medium" color={textColor}>Email Alerts</Text>
                                        <Text fontSize="sm" color={subTextColor}>Receive daily summary via email</Text>
                                    </Box>
                                    <Switch colorScheme="brand" isChecked />
                                </Flex>
                                <Divider borderColor={borderColor} />
                                <Flex justify="space-between" align="center">
                                    <Box>
                                        <Text fontWeight="medium" color={textColor}>Low Stock Alerts</Text>
                                        <Text fontSize="sm" color={subTextColor}>Notify when inventory is low</Text>
                                    </Box>
                                    <Switch colorScheme="brand" isChecked />
                                </Flex>
                            </VStack>
                        </TabPanel>

                        {/* Security Settings */}
                        <TabPanel p={0} w="full">
                            <Heading size="md" mb={6} color={textColor}>Security</Heading>
                            <VStack spacing={4} align="stretch" maxW={formMaxWidth}>
                                <FormControl>
                                    <FormLabel color={textColor}>Current Password</FormLabel>
                                    <Input type="password" bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                </FormControl>
                                <FormControl>
                                    <FormLabel color={textColor}>New Password</FormLabel>
                                    <Input type="password" bg={useColorModeValue('gray.50', 'gray.700')} border={0} />
                                </FormControl>
                                <Button colorScheme="brand" alignSelf="start">Change Password</Button>
                            </VStack>
                        </TabPanel>
                    </TabPanels>
                </Tabs>
            </Box>
        </Box>
    );
}
