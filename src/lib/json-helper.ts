import { DataNode } from '@/types/data';

export const parseNodeToJSON = (node: DataNode): any => {
    switch (node.type) {
        case 'string':
            return node.value;
        case 'number':
            return Number(node.value);
        case 'boolean':
            return node.value;
        case 'null':
            return null;
        case 'object':
            const obj: Record<string, any> = {};
            if (Array.isArray(node.value)) {
                node.value.forEach((child) => {
                    if (child.key) {
                        obj[child.key] = parseNodeToJSON(child);
                    }
                });
            }
            return obj;
        case 'array':
            if (Array.isArray(node.value)) {
                return node.value.map(parseNodeToJSON);
            }
            return [];
        default:
            return null;
    }
};

export const generateId = () => crypto.randomUUID();
