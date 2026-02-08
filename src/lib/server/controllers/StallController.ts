import { StallModel } from '$lib/server/models/StallModel';
import { CanteenModel } from '$lib/server/models/CanteenModel';
import type { Stall, Canteen } from '$lib/types';

export class StallController {
    static async getDataStalls(): Promise<{ success: true; data: { stalls: Stall[]; canteens: Canteen[] } }> {
        const stalls = await StallModel.getDataStalls();
        const canteens = await CanteenModel.getDataCanteens();
        return { success: true, data: { stalls, canteens } };
    }

    static async getDataStallsByCanteenId(canteenId: number): Promise<{ success: boolean; message?: string; data?: { canteen: Canteen; stalls: Stall[] } }> {
        const canteen = await CanteenModel.getDataCanteenById(canteenId);
        if (!canteen) {
            return { success: false, message: 'ไม่พบข้อมูลโรงอาหาร' };
        }
        const stalls = await StallModel.getDataStallsByCanteenId(canteenId);
        return { success: true, data: { canteen, stalls } };
    }
}
