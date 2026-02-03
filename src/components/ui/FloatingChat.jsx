import React from 'react';
import { MessageSquare } from 'lucide-react';

const FloatingChat = () => {
    return (
        <button className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 rounded-full shadow-2xl shadow-primary-500/40 flex items-center justify-center text-white hover:bg-primary-700 transition-all transform hover:scale-110 active:scale-95 z-50">
            <MessageSquare size={24} fill="white" />
        </button>
    );
};

export default FloatingChat;
