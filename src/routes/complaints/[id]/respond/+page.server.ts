import type { PageServerLoad, Actions } from './$types';
import { ComplaintController } from '$lib/server/controllers/ComplaintController';
import { error, redirect } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
    const complaintId = Number(params.id);
    const result = await ComplaintController.getDataComplaintById(complaintId);

    if (!result.success) {
        throw error(404, result.message);
    }

    return {
        complaint: result.data.complaint
    };
};

export const actions: Actions = {
    default: async ({ request, params }) => {
        const formData = await request.formData();
        const complaintId = Number(params.id);
        const message = formData.get('message') as string;

        const result = await ComplaintController.createResponse(complaintId, message);

        if (!result.success) {
            return { success: false, message: result.message };
        }

        throw redirect(303, `/complaints/${complaintId}`);
    }
};
