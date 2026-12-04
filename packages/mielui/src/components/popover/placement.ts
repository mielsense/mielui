import type { Placement } from '.';

export type PlacementPosition = {
    side: 'top' | 'bottom' | 'left' | 'right';
    align: 'start' | 'center' | 'end';
};

export function placementPosition(placement: Placement): PlacementPosition {
    const [side, align] = placement.split('-') as [
        PlacementPosition['side'],
        'start' | 'end' | undefined
    ];

    return {
        side,
        align: align ?? 'center'
    };
}
