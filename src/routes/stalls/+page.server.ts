import type { PageServerLoad } from './$types';
import { StallController } from '$lib/server/controllers/StallController';

export const load: PageServerLoad = async () => {
    const result = await StallController.getDataStalls();
    return {
        stalls: result.data.stalls,
        canteens: result.data.canteens
    };
};
