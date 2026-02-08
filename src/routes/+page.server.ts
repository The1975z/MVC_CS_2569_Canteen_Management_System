import type { PageServerLoad } from './$types';
import { ComplaintModel } from '$lib/server/models/ComplaintModel';
import { StallModel } from '$lib/server/models/StallModel';
import { CanteenModel } from '$lib/server/models/CanteenModel';

export const load: PageServerLoad = async () => {
    const complaints = await ComplaintModel.getDataComplaints();
    const stalls = await StallModel.getDataStalls();
    const canteens = await CanteenModel.getDataCanteens();

    const totalComplaints = complaints.length;
    const pendingComplaints = complaints.filter((c) => c.status === 'รอตรวจสอบ').length;
    const resolvedComplaints = complaints.filter((c) => c.status === 'ดำเนินการแล้ว').length;

    return {
        stats: {
            totalComplaints,
            pendingComplaints,
            resolvedComplaints,
            totalStalls: stalls.length,
            totalCanteens: canteens.length
        },
        recentComplaints: complaints.slice(0, 5)
    };
};
