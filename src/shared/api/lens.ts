export type Lens = {
    id: number;
    name: string;
    days: number;
}

export type LensValues = Omit<Lens, 'id'>;
