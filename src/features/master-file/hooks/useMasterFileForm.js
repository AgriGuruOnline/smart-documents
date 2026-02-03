import { useState, useMemo, useEffect } from 'react';
import incotermsData from '../../../data/incoterms.json';
import dispatchData from '../../../data/method_of_dispatch.json';
import shipmentTypesData from '../../../data/type_of_shipments.json';
import portsDataArray from '../../../data/ports.json';
import currenciesData from '../../../data/currencies.json';
import docInstructionsData from '../../../data/documents_instruction.json';
import freightChargesData from '../../../data/freight_charges.json';

export const useMasterFileForm = (shipmentReference) => {
    const [activeSection, setActiveSection] = useState('master');
    const [freightType, setFreightType] = useState('forwarder');
    const [dropdownLoading, setDropdownLoading] = useState({});
    const [activeProductMenu, setActiveProductMenu] = useState(null);
    const [createModalState, setCreateModalState] = useState({
        isOpen: false,
        initialName: '',
        initialType: 'customer',
        targetField: ''
    });

    const [formData, setFormData] = useState({
        incoterm: '',
        incotermPlace: '',
        dispatchMethod: '',
        shipmentType: '',
        portOfLoading: '',
        portOfDischarge: '',
        finalDestination: '',
        countryOfOrigin: '',
        countryOfFinalDestination: '',
        placeOfReceipt: '',
        preCarriageBy: '',
        currency: 'USD',
        taxName: '',
        taxRate: 0,
        exporter: '',
        consignee: '',
        buyer: '',
        logisticsProvider: '',
        notifyParty: '',
        etd: '',
        eta: '',
        vesselDetail: '',
        voyageNumber: '',
        blNumber: '',
        exportDecNumber: '',
        documentInstructions: '',
        freightCharges: '',
        marineCoverPolicy: '',
        isHazardous: '',
        isLetterOfCredit: '',
        lcNumber: '',
        specialInstructions: ''
    });

    const [contacts, setContacts] = useState([
        { value: 'agri_sea', label: 'Agri Sea Food Stuff', type: 'customer' },
        { value: 'agri_guru', label: 'Agri Guru Online Trade Private Limited', type: 'supplier' },
        { value: 'janki_groups', label: 'Janki Groups of Companies', type: 'forwarding_agent' },
        { value: 'maersk', label: 'Maersk Line', type: 'carrier' },
        { value: 'harshit_chavda', label: 'Harshit Chavda & Companies', type: 'other' }
    ]);

    const [products, setProducts] = useState([
        { id: 1, code: '', description: '', hsCode: '', quantity: 0, uom: '', unitPrice: 0, amount: 0 }
    ]);

    const [additionalCharges, setAdditionalCharges] = useState([
        { id: 1, description: '', amount: 0 }
    ]);

    const handleFieldChange = (field, value) => {
        setDropdownLoading(prev => ({ ...prev, [field]: true }));
        setFormData(prev => ({ ...prev, [field]: value }));
        setTimeout(() => {
            setDropdownLoading(prev => ({ ...prev, [field]: false }));
        }, 800);
    };

    const portsData = useMemo(() => portsDataArray[0] || {}, []);

    const options = useMemo(() => ({
        incoterms: incotermsData.map(item => ({
            value: item.code,
            label: `${item.code} - ${item.full_name}`
        })),
        dispatch: dispatchData.map(item => ({
            value: item.code,
            label: `${item.full_name} (${item.code})`
        })),
        shipmentTypes: shipmentTypesData.map(item => ({
            value: item.code,
            label: `${item.full_name} (${item.code})`
        })),
        ports: Object.entries(portsData).map(([code, details]) => ({
            value: code,
            label: `${details.name}, ${details.country} (${code})`
        })),
        countries: [...new Set(Object.values(portsData).map(p => p.country))].sort().map(c => ({
            value: c,
            label: c
        })),
        cities: [...new Set(Object.values(portsData).map(p => p.city).filter(Boolean))].sort().map(c => ({
            value: c,
            label: c
        })),
        currencies: currenciesData.map(c => ({
            value: c.code,
            label: `${c.code} - ${c.name}`
        })),
        instructionOptions: docInstructionsData.map(d => ({
            value: d.id,
            label: d.title
        })),
        freightOptions: freightChargesData.map(f => ({
            value: f.id,
            label: f.title
        })),
        suppliers: contacts.filter(c => c.type === 'supplier' || c.type === 'other'),
        customers: contacts.filter(c => c.type === 'customer' || c.type === 'other'),
        forwardersOnly: contacts.filter(c => c.type === 'forwarding_agent' || c.type === 'other'),
        carriersOnly: contacts.filter(c => c.type === 'carrier' || c.type === 'other'),
        allContacts: contacts
    }), [portsData, contacts]);

    const activeCurrency = useMemo(() =>
        currenciesData.find(c => c.code === formData.currency) || currenciesData[0]
        , [formData.currency]);

    const totals = useMemo(() => {
        const subtotal = products.reduce((sum, p) => sum + (p.quantity * p.unitPrice), 0);
        const totalCharges = additionalCharges.reduce((sum, c) => sum + Number(c.amount || 0), 0);
        const taxAmount = (subtotal + totalCharges) * (formData.taxRate / 100);
        const total = subtotal + totalCharges + taxAmount;

        return {
            subtotal,
            totalCharges,
            taxAmount,
            total
        };
    }, [products, additionalCharges, formData.taxRate]);

    const updateProduct = (id, field, value) => {
        setProducts(prev => prev.map(p =>
            p.id === id ? { ...p, [field]: value } : p
        ));
    };

    const addProduct = () => {
        setProducts(prev => [
            ...prev,
            { id: Date.now(), code: '', description: '', hsCode: '', quantity: 0, uom: '', unitPrice: 0, amount: 0 }
        ]);
    };

    const removeProduct = (id) => {
        if (products.length > 1) {
            setProducts(prev => prev.filter(p => p.id !== id));
            setActiveProductMenu(null);
        }
    };

    const updateCharge = (id, field, value) => {
        setAdditionalCharges(prev => prev.map(c =>
            c.id === id ? { ...c, [field]: value } : c
        ));
    };

    const addCharge = () => {
        setAdditionalCharges(prev => [
            ...prev,
            { id: Date.now(), description: '', amount: 0 }
        ]);
    };

    const removeCharge = (id) => {
        if (additionalCharges.length > 1) {
            setAdditionalCharges(prev => prev.filter(c => c.id !== id));
        } else {
            setAdditionalCharges([{ id: Date.now(), description: '', amount: 0 }]);
        }
    };

    const handleCreateContact = (name, field) => {
        let initialType = 'other';
        if (field === 'exporter') initialType = 'supplier';
        else if (field === 'consignee' || field === 'buyer') initialType = 'customer';
        else if (field === 'logisticsProvider') {
            initialType = freightType === 'forwarder' ? 'forwarding_agent' : 'other';
        } else if (field === 'notifyParty') initialType = 'other';

        setCreateModalState({
            isOpen: true,
            initialName: name,
            initialType: initialType,
            targetField: field
        });
    };

    const handleModalSubmit = (contactData) => {
        const newContact = {
            value: contactData.companyName.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now(),
            label: contactData.companyName,
            type: contactData.type
        };
        setContacts(prev => [...prev, newContact]);
        handleFieldChange(createModalState.targetField, newContact.value);
        setCreateModalState({ isOpen: false, initialName: '', targetField: '' });
    };

    return {
        activeSection, setActiveSection,
        freightType, setFreightType,
        dropdownLoading,
        activeProductMenu, setActiveProductMenu,
        createModalState, setCreateModalState,
        formData, setFormData,
        options,
        activeCurrency,
        totals,
        products,
        additionalCharges,
        handleFieldChange,
        updateProduct, addProduct, removeProduct,
        updateCharge, addCharge, removeCharge,
        handleCreateContact, handleModalSubmit
    };
};
