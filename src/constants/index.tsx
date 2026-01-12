import { colors } from "@/theme/colors";
import { 
    ListFilterIcon, 
    MenuIcon, 
    UtensilsCrossed, 
    Coffee, 
    Utensils, 
    Wine 
} from "lucide-react-native";

export const getTypeIcon = (value: string, color: string = colors.text) => {
    switch (value) {
        case 'all':
            return <ListFilterIcon size={16} color={color} />;
        case 'cuisines':
            return <UtensilsCrossed size={16} color={color} />;
        case 'caffes':
            return <Coffee size={16} color={color} />;
        case 'restaurants':
            return <Utensils size={16} color={color} />;
        case 'barsPubs':
            return <Wine size={16} color={color} />;
        default:
            return <MenuIcon size={16} color={color} />;
    }
};
