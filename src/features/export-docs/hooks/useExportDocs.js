import { useState, useEffect } from 'react';
import documentsData from '../../../data/documents.json';
import initialUserSets from '../../../data/user_sets.json';

export const useExportDocs = () => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [modalStep, setModalStep] = useState('selection'); // 'selection' or 'reference'
    const [selectedDocs, setSelectedDocs] = useState([]);
    const [reference, setReference] = useState('');
    const [allSets, setAllSets] = useState(() => {
        const saved = localStorage.getItem('user_sets');
        return saved ? JSON.parse(saved) : initialUserSets;
    });
    const [activeSet, setActiveSet] = useState(null);
    const [isMasterFileOpen, setIsMasterFileOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('user_sets', JSON.stringify(allSets));
    }, [allSets]);

    const toggleDocument = (id) => {
        setSelectedDocs(prev =>
            prev.includes(id)
                ? prev.filter(docId => docId !== id)
                : [...prev, id]
        );
    };

    const handleAddDocs = () => {
        if (selectedDocs.length > 0) {
            setModalStep('reference');
        }
    };

    const handleContinue = () => {
        const currentDate = new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });

        const newSet = {
            reference: reference,
            date: currentDate,
            docs: [
                { id: 'master', name: 'Master File', date: currentDate, type: 'master' },
                ...selectedDocs.map(docId => {
                    const docInfo = documentsData.find(d => d.id === docId);
                    return {
                        id: docId,
                        name: `${reference} ${docInfo?.name || 'Document'}`,
                        date: currentDate,
                        type: 'doc'
                    };
                })
            ]
        };

        const newSetWithId = { ...newSet, id: Date.now().toString() };
        setAllSets(prev => [newSetWithId, ...prev]);
        setActiveSet(newSetWithId);
        setIsAddModalOpen(false);
        // Reset modal state
        setTimeout(() => {
            setModalStep('selection');
            setReference('');
            setSelectedDocs([]);
        }, 300);
    };

    const handleBack = () => {
        setModalStep('selection');
    };

    const handleCloseModal = () => {
        setIsAddModalOpen(false);
        // Reset state for next time
        setTimeout(() => {
            setModalStep('selection');
            setReference('');
        }, 300);
    };

    return {
        isAddModalOpen, setIsAddModalOpen,
        modalStep, setModalStep,
        selectedDocs, setSelectedDocs,
        reference, setReference,
        allSets, setAllSets,
        activeSet, setActiveSet,
        isMasterFileOpen, setIsMasterFileOpen,
        toggleDocument,
        handleAddDocs,
        handleContinue,
        handleBack,
        handleCloseModal
    };
};
