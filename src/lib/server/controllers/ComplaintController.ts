import { ComplaintModel } from '$lib/server/models/ComplaintModel';
import { ResponseModel } from '$lib/server/models/ResponseModel';
import type { Complaint, Response } from '$lib/types';

export class ComplaintController {
    static async getDataComplaints(): Promise<{ success: true; data: Complaint[] }> {
        const complaints = await ComplaintModel.getDataComplaints();
        return { success: true, data: complaints };
    }

    static async getDataComplaintById(complaintId: number): Promise<{ success: boolean; message?: string; data?: { complaint: Complaint; responses: Response[] } }> {
        const complaint = await ComplaintModel.getDataComplaintById(complaintId);
        if (!complaint) {
            return { success: false, message: 'ไม่พบข้อมูลการร้องเรียน' };
        }
        const responses = await ResponseModel.getDataResponsesByComplaintId(complaintId);
        return { success: true, data: { complaint, responses } };
    }

    static async createComplaint(stallId: number, category: string, description: string): Promise<{ success: boolean; message?: string; data?: { complaintId: number } }> {
        if (!stallId || !category || !description) {
            return { success: false, message: 'กรุณากรอกข้อมูลให้ครบถ้วน' };
        }
        const insertId = await ComplaintModel.createComplaint(stallId, category, description);
        return { success: true, data: { complaintId: insertId } };
    }

    static async createResponse(complaintId: number, message: string): Promise<{ success: boolean; message?: string }> {
        if (!complaintId || !message) {
            return { success: false, message: 'กรุณากรอกข้อความตอบกลับ' };
        }
        await ResponseModel.createResponse(complaintId, message);
        await ComplaintModel.updateComplaintStatus(complaintId, 'ดำเนินการแล้ว');
        return { success: true };
    }
}
