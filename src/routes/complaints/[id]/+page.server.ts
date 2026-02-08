import type { PageServerLoad } from './$types';
import { ComplaintController } from '$lib/server/controllers/ComplaintController';
import { error } from '@sveltejs/kit';

export const load: PageServerLoad = async ({ params }) => {
    const complaintId = Number(params.id);
    const result = await ComplaintController.getDataComplaintById(complaintId);

    if (!result.success) {
        throw error(404, result.message);
    }

    return {
        complaint: result.data.complaint,
        responses: result.data.responses
    };
};
