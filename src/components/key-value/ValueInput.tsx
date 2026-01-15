import React from 'react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { DataType } from '@/types/data';

interface ValueInputProps {
    type: DataType;
    value: any;
    onChange: (val: any) => void;
}

export const ValueInput: React.FC<ValueInputProps> = ({ type, value, onChange }) => {
    if (type === 'string') {
        return (
            <Input
                value={value as string || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Value"
                className="h-8 max-w-[200px]"
            />
        );
    }

    if (type === 'number') {
        return (
            <Input
                type="number"
                value={value as number || 0}
                onChange={(e) => onChange(Number(e.target.value))}
                placeholder="0"
                className="h-8 max-w-[200px]"
            />
        );
    }

    if (type === 'boolean') {
        return (
            <div className="flex items-center space-x-2">
                <Switch
                    checked={value as boolean || false}
                    onCheckedChange={onChange}
                />
                <span className="text-sm text-gray-500">{value ? 'True' : 'False'}</span>
            </div>
        );
    }

    if (type === 'null') {
        return <span className="text-sm text-gray-400 italic">null</span>;
    }

    return null; // Object and Array handled by parent
};
