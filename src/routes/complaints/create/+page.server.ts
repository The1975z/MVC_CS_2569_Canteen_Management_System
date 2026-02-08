import type { PageServerLoad, Actions } from './$types';
import { StallModel } from '$lib/server/models/StallModel';
import { CanteenModel } from '$lib/server/models/CanteenModel';
import { ComplaintController } from '$lib/server/controllers/ComplaintController';
import { redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async () => {
    const stalls = await StallModel.getDataStalls();
    const canteens = await CanteenModel.getDataCanteens();
    return { stalls, canteens };
};

export const actions: Actions = {
    default: async ({ request }) => {
        const formData = await request.formData();
        const stallId = Number(formData.get('stall_id'));
        const category = formData.get('category') as string;
        const description = formData.get('description') as string;

        const result = await ComplaintController.createComplaint(stallId, category, description);

        if (!result.success) {
            return { success: false, message: result.message };
        }

        throw redirect(303, `/complaints/${result.data.complaintId}`);
    }
};
