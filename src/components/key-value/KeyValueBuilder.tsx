'use client';

import React, { useState, useMemo } from 'react';
import { DataNode } from '@/types/data';
import { NodeItem } from './NodeItem';
import { generateId, parseNodeToJSON } from '@/lib/json-helper';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export const KeyValueBuilder = () => {
    const [data, setData] = useState<DataNode>({
        id: 'root',
        key: 'root',
        type: 'object',
        value: [
            { id: 'initial-1', key: 'name', type: 'string', value: 'Project X' },
            { id: 'initial-2', key: 'isActive', type: 'boolean', value: true },
        ]
    });

    const jsonOutput = useMemo(() => {
        return parseNodeToJSON(data);
    }, [data]);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-100px)]">
            {/* Editor Panel */}
            <Card className="flex flex-col h-full overflow-hidden border-neutral-200 shadow-sm">
                <CardHeader className="bg-neutral-50 border-b border-neutral-100 py-3">
                    <CardTitle className="text-sm font-medium text-neutral-600 uppercase tracking-wider">
                        Configuration Editor
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-auto p-4">
                    <NodeItem
                        node={data}
                        onChange={setData}
                        onDelete={() => {
                            // Prevent root deletion or handle reset
                            alert("Cannot delete root node");
                        }}
                        parentType="root"
                    />
                </CardContent>
            </Card>

            {/* JSON Preview Panel */}
            <Card className="flex flex-col h-full overflow-hidden bg-neutral-900 border-neutral-800 text-neutral-300 shadow-sm">
                <CardHeader className="bg-neutral-950 border-b border-neutral-800 py-3">
                    <CardTitle className="text-sm font-medium text-neutral-400 uppercase tracking-wider">
                        Live JSON Preview
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-auto p-4 font-mono text-xs md:text-sm">
                    <pre>{JSON.stringify(jsonOutput, null, 2)}</pre>
                </CardContent>
            </Card>
        </div>
    );
};
