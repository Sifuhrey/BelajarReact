export interface CategoryOption {
    value: string
    label: string
    queryParam: 'role' | 'lane'
}

export const category = [
    {
        label: 'Roles',
        options: [
            {
                value: 'tank',
                label: 'Tank',
                queryParam: 'role',
            },
            {
                value: 'fighter',
                label: 'Fighter',
                queryParam: 'role',
            },
            {
                value: 'assassin',
                label: 'Assassin',
                queryParam: 'role',
            },
            {
                value: 'mage',
                label: 'Mage',
                queryParam: 'role',
            },
            {
                value: 'marksman',
                label: 'Marksman',
                queryParam: 'role',
            },
            {
                value: 'support',
                label: 'Support',
                queryParam: 'role',
            },
        ],
    },
    {
        label: 'Lanes',
        options: [
            {
                value: 'exp',
                label: 'Exp Lane',
                queryParam: 'lane',
            },
            {
                value: 'mid',
                label: 'Mid Lane',
                queryParam: 'lane',
            },
            {
                value: 'roam',
                label: 'Roam',
                queryParam: 'lane',
            },
            {
                value: 'jungle',
                label: 'Jungle',
                queryParam: 'lane',
            },
            {
                value: 'gold',
                label: 'Gold Lane',
                queryParam: 'lane',
            },
        ],
    },
] satisfies {
    label: string
    options: CategoryOption[]
}[]
