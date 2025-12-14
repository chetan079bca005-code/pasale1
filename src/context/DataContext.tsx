import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface InventoryItem {
    id: number;
    name: string;
    sku: string;
    category: string;
    stock: number;
    price: number; // Selling Price
    costPrice: number; // New field
    tax: number; // New field (percentage)
    image?: string; // New field (data URL or path)
    lastUpdated: string;
}

export interface Transaction {
    id: number;
    date: string;
    type: 'Sale' | 'Purchase' | 'Expense';
    party: string;
    amount: number;
    status: 'Paid' | 'Unpaid' | 'Pending';
    items?: { itemId: number; quantity: number; price: number }[]; // For detailed transactions
}

export interface Party {
    id: number;
    name: string;
    type: 'Customer' | 'Supplier';
    phone: string;
    receivable: number;
    payable: number;
}

interface DataContextType {
    inventory: InventoryItem[];
    transactions: Transaction[];
    parties: Party[];
    addItem: (item: Omit<InventoryItem, 'id' | 'lastUpdated'>) => void;
    addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
    addParty: (party: Omit<Party, 'id' | 'receivable' | 'payable'>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
    const [inventory, setInventory] = useState<InventoryItem[]>([
        { id: 1, name: 'Basmati Rice', sku: 'RICE-001', category: 'Grains', stock: 45, price: 1500, costPrice: 1200, tax: 13, lastUpdated: '2023-11-25', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=200' },
        { id: 2, name: 'Sunflow Oil', sku: 'OIL-022', category: 'Essentials', stock: 12, price: 280, costPrice: 240, tax: 13, lastUpdated: '2023-11-26' },
    ]);

    const [transactions, setTransactions] = useState<Transaction[]>([
        { id: 1, date: '2023-11-20', type: 'Sale', party: 'Ram Sharma', amount: 4500, status: 'Paid' },
        { id: 2, date: '2023-11-21', type: 'Purchase', party: 'ABC Traders', amount: 12000, status: 'Unpaid' },
        { id: 3, date: '2023-11-21', type: 'Expense', party: 'Electricity', amount: 1500, status: 'Paid' },
        { id: 4, date: '2023-11-22', type: 'Sale', party: 'Sita Omni', amount: 2200, status: 'Paid' },
    ]);

    const [parties, setParties] = useState<Party[]>([
        { id: 1, name: 'Ram Sharma', type: 'Customer', phone: '9841XXXXXX', receivable: 500, payable: 0 },
        { id: 2, name: 'ABC Traders', type: 'Supplier', phone: '01-4XXXXXX', receivable: 0, payable: 12000 },
    ]);

    const addItem = (item: Omit<InventoryItem, 'id' | 'lastUpdated'>) => {
        const newItem = {
            ...item,
            id: inventory.length + 1,
            lastUpdated: new Date().toISOString().split('T')[0],
        };
        setInventory([...inventory, newItem]);
    };

    const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
        const newTransaction = {
            ...transaction,
            id: transactions.length + 1,
        };
        setTransactions([newTransaction, ...transactions]);
    };

    const addParty = (party: Omit<Party, 'id' | 'receivable' | 'payable'>) => {
        const newParty = {
            ...party,
            id: parties.length + 1,
            receivable: 0,
            payable: 0,
        };
        setParties([...parties, newParty]);
    };

    return (
        <DataContext.Provider value={{ inventory, transactions, parties, addItem, addTransaction, addParty }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
