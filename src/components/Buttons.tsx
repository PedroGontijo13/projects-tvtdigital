import { FaWhatsapp } from 'react-icons/fa';

interface ButtonProps {
    text?: string;
    onClick?: () => void;
    href?: string;
}

export const WhatsAppButton: React.FC<ButtonProps> = ({ 
    text = "AGENDE SUA AVALIAÇÃO", 
    onClick,
    href = "https://wa.me/5511999999999"
}) => {
    const buttonContent = (
        <>
            <span className="font-medium">{text}</span>
            <FaWhatsapp className="text-2xl" />
        </>
    );

    const baseClasses = "bg-light-green text-white px-8 py-4 rounded-full flex items-center justify-center gap-3 hover:opacity-90 transition-opacity uppercase text-sm tracking-wide bg-wpp-green";

    if (href) {
        return (
            <a 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer"
                className={baseClasses}
            >
                {buttonContent}
            </a>
        );
    }

    return (
        <button onClick={onClick} className={baseClasses}>
            {buttonContent}
        </button>
    );
}
