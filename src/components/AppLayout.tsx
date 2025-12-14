import React, { ReactNode } from 'react';
import {
    Box,
    useColorModeValue,
    Drawer,
    DrawerContent,
    useDisclosure,
} from '@chakra-ui/react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Outlet } from 'react-router-dom';

interface AppLayoutProps {
    children?: ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const bg = useColorModeValue('gray.50', 'gray.900');

    return (
        <Box minH="100vh" w="100vw" bg={bg} overflowX="hidden">
            <Sidebar />
            <Drawer
                autoFocus={false}
                isOpen={isOpen}
                placement="left"
                onClose={onClose}
                returnFocusOnClose={false}
                onOverlayClick={onClose}
                size="full">
                <DrawerContent>
                    <Sidebar />
                </DrawerContent>
            </Drawer>

            {/* Header */}
            <Box ml={{ base: 0, md: 60 }} w={{ base: 'full', md: 'calc(100% - 240px)' }} transition=".3s ease" position="fixed" top="0" zIndex="999">
                <Header onOpen={onOpen} />
            </Box>

            {/* Main Content */}
            <Box ml={{ base: 0, md: 60 }} mt="20" p="8" transition=".3s ease" w={{ base: 'full', md: 'calc(100% - 240px)' }}>
                {children || <Outlet />}
            </Box>
        </Box>
    );
};
