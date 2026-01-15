export type DataType = 'string' | 'number' | 'boolean' | 'null' | 'object' | 'array';

export interface DataNode {
    id: string;
    key: string;
    type: DataType;
    value: string | number | boolean | null | DataNode[];
}
