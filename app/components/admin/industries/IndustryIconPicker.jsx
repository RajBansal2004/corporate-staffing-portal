import {
    Building2,
    Factory,
    Phone,
    Landmark,
    HeartPulse,
    GraduationCap,
    Truck,
    Warehouse,
    Shield,
    FlaskConical,
    BriefcaseBusiness,
    ShoppingCart,
    Plane,
    Hotel,
    Utensils,
    Cpu,
    HardHat,
    Zap,
    Radio,
    Banknote,
    Hospital,
    School,
    Bus,
    Ship,
    Globe2,
    Home,
    Settings,
    Users,
    Store,
} from "lucide-react";

export const industryIcons = {
    Building2,
    Factory,
    Phone,
    Landmark,
    HeartPulse,
    GraduationCap,
    Truck,
    Warehouse,
    Shield,
    FlaskConical,
    BriefcaseBusiness,
    ShoppingCart,
    Plane,
    Hotel,
    Utensils,
    Cpu,
    HardHat,
    Zap,
    Radio,
    Banknote,
    Hospital,
    School,
    Bus,
    Ship,
    Globe2,
    Home,
    Settings,
    Users,
    Store,
};

export default function IndustryIconPicker({
    value,
    onChange,
}) {
    return (
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
            {Object.entries(industryIcons).map(
                ([name, Icon]) => {
                    const active = value === name;

                    return (
                        <button
                            key={name}
                            type="button"
                            title={name}
                            onClick={() =>
                                onChange(name)
                            }
                            className={`
                                flex h-11 w-11
                                items-center justify-center
                                rounded-xl border
                                transition
                                ${
                                    active
                                        ? "border-[#0D3B8E] bg-[#0D3B8E] text-white shadow-md"
                                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                                }
                            `}
                        >
                            <Icon
                                size={19}
                                strokeWidth={2}
                            />
                        </button>
                    );
                }
            )}
        </div>
    );
}