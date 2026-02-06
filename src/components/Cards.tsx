import AliancasIcon from '../assets/aliancasIcon.svg';
import BrincosIcon from '../assets/brincoIcon.svg';
import CorrentesIcon from '../assets/correnteIcon.svg';

export const IconType = {
    Aliancas: 'aliancas',
    Brincos: 'brincos',
    Correntes: 'correntes',
} as const;

export type IconType = typeof IconType[keyof typeof IconType];

const IconMap = {
    [IconType.Aliancas]: AliancasIcon,
    [IconType.Brincos]: BrincosIcon,
    [IconType.Correntes]: CorrentesIcon,
} as const;

interface CardProps {
    icon: IconType;
    description: string;
}

export const Card: React.FC<CardProps> = ({ icon, description }) => {
    const IconComponent = IconMap[icon];
    
    return (
        <div className="card bg-light-green p-4 rounded-lg mb-4 my-4 flex flex-col">
            <img src={IconComponent} alt={icon} className="card-icon w-8.5 mt-8 mb-10.25" />
            <p className="card-description text-[14px] text-white mb-8">{description}</p>
        </div>
    );
}