'use client';

import React, { useState } from 'react';
import { DataNode, DataType } from '@/types/data';
import { ValueInput } from './ValueInput';
import { generateId } from '@/lib/json-helper';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger
} from '@/components/ui/collapsible';
import {
    ChevronRight,
    ChevronDown,
    Trash2,
    Plus,
    MoreHorizontal
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NodeItemProps {
    node: DataNode;
    onChange: (node: DataNode) => void;
    onDelete: () => void;
    parentType: 'object' | 'array' | 'root';
    level?: number;
}

const DATA_TYPES: DataType[] = ['string', 'number', 'boolean', 'object', 'array', 'null'];

export const NodeItem: React.FC<NodeItemProps> = ({
    node,
    onChange,
    onDelete,
    parentType,
    level = 0
}) => {
    const [isOpen, setIsOpen] = useState(true);

    const handleTypeChange = (newType: DataType) => {
        let newValue: any = node.value;

        // Reset value if switching between primitive and structural
        if ((newType === 'object' || newType === 'array') &&
            (node.type !== 'object' && node.type !== 'array')) {
            newValue = [];
        } else if ((node.type === 'object' || node.type === 'array') &&
            (newType !== 'object' && newType !== 'array')) {
            // Default values for primitives
            if (newType === 'string') newValue = '';
            if (newType === 'number') newValue = 0;
            if (newType === 'boolean') newValue = false;
            if (newType === 'null') newValue = null;
        }

        onChange({ ...node, type: newType, value: newValue });
        if (newType === 'object' || newType === 'array') {
            setIsOpen(true);
        }
    };

    const handleKeyChange = (key: string) => {
        onChange({ ...node, key });
    };

    const handleValueChange = (val: any) => {
        onChange({ ...node, value: val });
    };

    const addChild = () => {
        if (!Array.isArray(node.value)) return;

        const newChild: DataNode = {
            id: generateId(),
            key: node.type === 'object' ? 'newKey' : '', // Default key for objects
            type: 'string',
            value: '',
        };

        onChange({
            ...node,
            value: [...node.value, newChild],
        });
        setIsOpen(true);
    };

    const updateChild = (index: number, updatedChild: DataNode) => {
        if (!Array.isArray(node.value)) return;
        const newValues = [...node.value];
        newValues[index] = updatedChild;
        onChange({ ...node, value: newValues });
    };

    const deleteChild = (index: number) => {
        if (!Array.isArray(node.value)) return;
        const newValues = node.value.filter((_, i) => i !== index);
        onChange({ ...node, value: newValues });
    };

    const isStructural = node.type === 'object' || node.type === 'array';
    const showKey = parentType === 'object'; // Only show key input if parent is object

    return (
        <div className="w-full font-mono text-sm">
            <div className={cn(
                "flex items-center gap-2 py-2 group hover:bg-neutral-50/50 rounded lg:px-2 transition-colors",
                level === 0 && "bg-transparent"
            )}>
                {/* Helper for indentation visualization could go here */}

                {/* Toggle / Spacer */}
                {isStructural ? (
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 p-0 hover:bg-neutral-200"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                    </Button>
                ) : (
                    <div className="w-6" />
                )}

                {/* Key Input (if applicable) */}
                {showKey && (
                    <div className="flex items-center gap-1">
                        <Input
                            value={node.key}
                            onChange={(e) => handleKeyChange(e.target.value)}
                            className="h-8 w-32 md:w-40 border-transparent hover:border-input focus:border-input bg-transparent font-medium text-neutral-700"
                            placeholder="Key"
                        />
                        <span className="text-neutral-400">:</span>
                    </div>
                )}

                {/* Type Selector - styled to look cleaner */}
                <Select value={node.type} onValueChange={(v) => handleTypeChange(v as DataType)}>
                    <SelectTrigger className="h-8 w-[100px] border-none bg-neutral-100 text-neutral-500 hover:text-neutral-900 focus:ring-0">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {DATA_TYPES.map((t) => (
                            <SelectItem key={t} value={t}>
                                {t}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                {/* Value Input (if primitive) */}
                {!isStructural && (
                    <ValueInput type={node.type} value={node.value} onChange={handleValueChange} />
                )}

                {/* Actions */}
                <div className="ml-auto flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {isStructural && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={addChild}
                            className="h-8 px-2 text-neutral-500 hover:text-neutral-900"
                        >
                            <Plus className="h-4 w-4 mr-1" /> Add
                        </Button>
                    )}

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onDelete}
                        className="h-6 w-6 text-neutral-400 hover:text-red-500"
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Nested Children */}
            {isStructural && isOpen && (
                <div className="pl-6 border-l border-neutral-100 ml-3">
                    {Array.isArray(node.value) && node.value.map((child, index) => (
                        <NodeItem
                            key={child.id}
                            node={child}
                            onChange={(updated) => updateChild(index, updated)}
                            onDelete={() => deleteChild(index)}
                            parentType={node.type as 'object' | 'array'}
                            level={level + 1}
                        />
                    ))}

                    {/* Empty State / Add Button for empty expansion */}
                    {Array.isArray(node.value) && node.value.length === 0 && (
                        <div className="py-2 pl-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={addChild}
                                className="h-7 text-xs border-dashed text-neutral-400"
                            >
                                <Plus className="h-3 w-3 mr-1" /> Add item
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
