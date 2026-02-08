import type { PageServerLoad } from './$types';
import { ComplaintController } from '$lib/server/controllers/ComplaintController';

export const load: PageServerLoad = async () => {
    const result = await ComplaintController.getDataComplaints();
    return { complaints: result.data };
};
